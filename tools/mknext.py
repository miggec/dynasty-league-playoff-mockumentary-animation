"""Write 2026/next.html: 2026/index.html with the whole cast loaded up front, which the check scripts open straight from disk."""
import os;R=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'2026','')
s=open(R+'index.html').read();k='<script src="body.js"></script>\n'
assert k in s
open(R+'next.html','w').write(s.replace(k,k+''.join(f'<script src="cast/{f}"></script>\n' for f in sorted(os.listdir(R+'cast')) if f.endswith('.js'))))
