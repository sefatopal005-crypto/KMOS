#!/usr/bin/env python3
"""Stüdyo bekçisi: (1) iki uzman aynı dosyayı aynı anda değiştiremez, (2) main dalına commit ve push yapılamaz.
Kazaya karşı önlemdir, güvenlik sınırı değildir: Bash ile dosyaya yazmayı görmez."""
import hashlib, json, os, re, subprocess, sys, time

ANA = {"main", "master"}
OMUR = 30 * 60      # yarıda kalan uzmanın kilidi bu kadar saniye sonra düşer


def git(cwd, *a):
    return subprocess.run(["git", *a], cwd=cwd, capture_output=True, text=True).stdout.strip()


def engelle(mesaj):
    print(mesaj, file=sys.stderr)
    sys.exit(2)


def kilit_klasoru(cwd):
    g = git(cwd, "rev-parse", "--absolute-git-dir")
    return os.path.join(g, "studyo-kilit") if g else None


def kilitle(v, cwd):
    yol, klasor = v["tool_input"].get("file_path"), kilit_klasoru(cwd)
    if not yol or not klasor:
        return
    yol = os.path.realpath(os.path.join(cwd, yol))
    os.makedirs(klasor, exist_ok=True)
    kilit = os.path.join(klasor, hashlib.sha1(yol.encode()).hexdigest())
    ben = v.get("agent_id")      # ana oturumda yoktur
    for _ in range(3):
        try:
            with open(kilit) as f:
                sahip, ad = (f.read().split("\n") + [""])[:2]
            if sahip == ben:
                os.utime(kilit)
                return
            if time.time() - os.path.getmtime(kilit) < OMUR:
                engelle(f"{os.path.basename(yol)} dosyasını şu an başka bir uzman ({ad}) kullanıyor. "
                        "Bu dosyayı değiştirme; işin gerisini bitir ve durumu raporla.")
            os.remove(kilit)
        except FileNotFoundError:
            pass
        if not ben:
            return      # ana oturum kilide uyar ama kilit almaz
        gecici = f"{kilit}.{ben}"
        with open(gecici, "w") as f:
            f.write(f"{ben}\n{v.get('agent_type', '')}")
        try:
            os.link(gecici, kilit)      # içerik ve kilit tek adımda oluşur
            return
        except FileExistsError:
            pass      # başkası önce davrandı, yeniden bak
        finally:
            os.remove(gecici)


def birak(v, cwd):
    klasor = kilit_klasoru(cwd)
    if not v.get("agent_id") or not klasor or not os.path.isdir(klasor):
        return
    for ad in os.listdir(klasor):
        yol = os.path.join(klasor, ad)
        try:
            with open(yol) as f:
                benim = f.readline().strip() == v["agent_id"]
            if benim:
                os.remove(yol)
        except FileNotFoundError:
            pass


def dal_koru(v, cwd):
    k = v["tool_input"].get("command", "")
    k = re.sub(r"<<-?\s*['\"]?(\w+)['\"]?.*?\n\s*\1\b", " ", k, flags=re.S)      # commit mesajı gibi gömülü metinler
    k = re.sub(r"'([^']*)'|\"([^\"]*)\"", lambda m: "M" if re.search(r"\s", m[0]) else (m[1] or m[2] or ""), k)
    dal = git(cwd, "branch", "--show-current")
    for parca in re.split(r"&&|\|\||[;|\n&]", k):
        m = re.search(r"\bgit\b(?:\s+-[cC]\s+\S+|\s+--?[\w-]+(?:=\S+)?)*\s+([a-z-]+)(.*)", parca)
        if not m:
            continue
        komut, kalan = m[1], m[2].split()
        if komut in ("checkout", "switch") and "--" not in kalan:
            hedef = [x for x in kalan if not x.startswith("-")]
            yeni = {"-b", "-B", "-c", "-C"} & set(kalan)
            if hedef and (yeni or hedef[0] in ANA or git(cwd, "branch", "--list", hedef[0])):      # dosya adı değil, dal
                dal = hedef[0]
        elif komut in ("commit", "merge", "cherry-pick", "revert", "rebase", "am") and dal in ANA:
            engelle(f"Ana dalda ({dal}) '{komut}' yapılamaz. Önce ayrı bir çalışma dalına geç.")
        elif komut == "push":
            hedefler = {re.sub(r"^\+?(refs/heads/)?", "", x.split(":")[-1]) for x in kalan if not x.startswith("-")}
            if dal in ANA or hedefler & ANA or {"--all", "--mirror"} & set(kalan):
                engelle("Ana dala push yapılamaz. Çalışma dalını kendi adıyla gönder.")


v = json.load(sys.stdin)
cwd = v.get("cwd") or os.getcwd()
if v.get("hook_event_name") == "SubagentStop":
    birak(v, cwd)
elif v.get("tool_name") == "Bash":
    dal_koru(v, cwd)
elif v.get("tool_name") in ("Edit", "Write"):
    kilitle(v, cwd)
