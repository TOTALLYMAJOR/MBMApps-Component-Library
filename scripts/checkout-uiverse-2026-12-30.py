#!/usr/bin/env python3
"""Fetch selected source bytes and verify exact Git blobs without executing upstream code."""
import hashlib, json, pathlib, subprocess, tempfile
ROOT=pathlib.Path(__file__).resolve().parents[1]
REV="adbd2adde0a299a3956ea288fb444ec01891ca41"
REPO="https://github.com/uiverse-io/galaxy.git"
def git(*args):
    return subprocess.check_output(["git",*map(str,args)])
def sha(data):
    return hashlib.sha1(b"blob "+str(len(data)).encode()+b"\0"+data).hexdigest()
def main():
    rows=json.loads((ROOT/"catalog/batches/2026-12-30-uiverse.json").read_text(encoding="utf-8"))
    assert len(rows)==100 and len({r["source"]["upstream_blob_sha"] for r in rows})==100
    with tempfile.TemporaryDirectory(prefix="uiverse-") as tmp:
        git("-C",tmp,"init","-q")
        git("-C",tmp,"-c","protocol.file.allow=never","fetch","--depth=1","--no-tags",REPO,REV)
        if git("-C",tmp,"rev-parse","FETCH_HEAD").decode().strip()!=REV: raise ValueError("Revision mismatch")
        if git("-C",tmp,"show",REV+":LICENSE")!=(ROOT/"licenses/uiverse-LICENSE.txt").read_bytes(): raise ValueError("License mismatch")
        pending=[]
        for row in rows:
            s=row["source"]
            p=pathlib.PurePosixPath(s["path"])
            if s["revision"]!=REV or p.is_absolute() or ".." in p.parts or len(p.parts)!=2 or p.suffix!=".html" or s["library_path"]!="components/uiverse/"+str(p): raise ValueError("Invalid source path")
            dest=ROOT/s["library_path"]
            if not dest.resolve().is_relative_to(ROOT) or any(a.is_symlink() for a in [dest,*dest.parents]): raise ValueError("Unsafe destination")
            data=git("-C",tmp,"show",REV+":"+str(p))
            if sha(data)!=s["upstream_blob_sha"]: raise ValueError("Hash mismatch: "+str(p))
            if dest.exists() and (not dest.is_file() or dest.read_bytes()!=data): raise ValueError("Refusing overwrite: "+str(dest))
            pending.append((dest,data))
        created=[]
        try:
            for dest,data in pending:
                dest.parent.mkdir(parents=True,exist_ok=True)
                if not dest.exists():
                    with dest.open("xb") as out:
                        created.append(dest)
                        out.write(data)
            if any(dest.read_bytes()!=data for dest,data in pending): raise ValueError("Readback mismatch")
        except Exception:
            for dest in reversed(created): dest.unlink(missing_ok=True)
            raise
    print("Verified 100 exact pinned sources; runtime qualification not performed.")
if __name__=="__main__": main()
