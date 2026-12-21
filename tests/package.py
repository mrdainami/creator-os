"""Produce the distributable from an explicit allowlist. Never copy a user's workspace."""
import pathlib,sys,zipfile
root=pathlib.Path(__file__).resolve().parents[1]
files=['brandkit.py','.agents/skills/creator-os/packaging.md','AGENTS.md','GEMINI.md','README.md','.agents/skills/creator-os/SKILL.md','studio.py','board/index.html','board/studio.css','board/studio.js','board/sample.json','.gitignore']
out=pathlib.Path(sys.argv[1])
files.append('.agents/skills/creator-os/writing.md')
with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_DEFLATED) as package:
    for name in files:
        p=root/name
        assert p.resolve()==p
        assert '/Users/' not in p.read_text(encoding="utf-8")
        package.write(p,'Creator OS/'+name)
with zipfile.ZipFile(out) as package:
    assert package.testzip() is None
    assert len(package.namelist())==len(files)
print(out, out.stat().st_size,'bytes')
