import glob,hashlib,sys
H={}
for f in glob.glob('/tmp/claude-tool-results/*/mcp-Google_Drive-blob-*'): H[hashlib.sha256(open(f,'rb').read()).hexdigest()[:10]]=f
k,*h=sys.argv[1:];d=b''.join(open(H[x],'rb').read() for x in h);open(k+'.mp4','wb').write(d);print(k,len(d))
