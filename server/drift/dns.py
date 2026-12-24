# A-posten dollhouserunway.8bitcat.io genom Cloudflares proxy till egna servern.
import json,os,urllib.request as u
def g(m,p,d=None):
    r=u.Request("https://api.cloudflare.com/client/v4"+p,method=m,data=json.dumps(d).encode() if d else None,headers={"Authorization":"Bearer "+os.environ["T"],"Content-Type":"application/json","User-Agent":"curl/8"})
    try: return json.loads(u.urlopen(r,timeout=20).read())
    except u.HTTPError as e: return {"success":False,"fel":e.read()[:200].decode()}
N="dollhouserunway.8bitcat.io"; Z=g("GET","/zones?name=8bitcat.io")["result"][0]["id"]; f=g("GET",f"/zones/{Z}/dns_records?name={N}")["result"]
print("finns:",[(x["type"],x["content"]) for x in f]) if f else print("A-post:",{k:v for k,v in g("POST",f"/zones/{Z}/dns_records",{"type":"A","name":N,"content":open(os.path.expanduser("~/.secrets/dollhouserunway-server.txt")).read().strip(),"proxied":True,"ttl":1,"comment":"egen server (Hetzner), dress-up/server"}).items() if k in("success","fel")})
