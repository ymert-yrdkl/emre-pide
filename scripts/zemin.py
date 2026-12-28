# Koyu taş tezgâh (tepeden) + un serpintisi + pide gölgesi: menü fotoğrafı ve site sahneleri için
import numpy as np, sys
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter as g
def zemin(w,h,tohum=3,un=1.0,isik=(0.25,0.1),koyu=(38,31,28)):
    r=np.random.default_rng(tohum); s=max(w,h)/1200
    n=sum(a*(lambda x:(x-x.mean())/x.std())(g(r.standard_normal((h,w)).astype('f4'),k*s)) for a,k in((.9,.7),(.7,2.5),(.9,9),(1.2,40),(1.2,130)))
    Y,X=np.mgrid[0:h,0:w].astype('f4'); d=np.hypot((X/w-isik[0])*w,(Y/h-isik[1])*h)/max(w,h)
    L=np.clip(1.55-1.15*d,.28,None)
    im=np.array(koyu,'f4')[None,None]*(1+.085*n[...,None])*L[...,None]
    # un: yumuşak bulut + taneler
    b=g(r.standard_normal((h,w)).astype('f4'),55*s); b=np.clip((b/b.std()-.55),0,None)
    t=(r.random((h,w))>.9965).astype('f4')*r.random((h,w)); t=g(t,.8*s)*7+g((r.random((h,w))>.99955).astype('f4'),1.7*s)*14
    dok=np.clip(.55+.45*(lambda x:(x-x.mean())/x.std())(g(r.standard_normal((h,w)).astype('f4'),1.2*s)),0,1.6)
    u=np.clip(un*(b*.16*dok+t*np.clip(.18+b,0,1.3)*.55),0,.8)[...,None]
    return im*(1-u)+np.array((236,226,210),'f4')*u*np.clip(L,.35,1.2)[...,None]
def kaydir(a,dy,dx):
    b=np.zeros_like(a); b[dy:,dx:]=a[:a.shape[0]-dy,:a.shape[1]-dx]; return b
def koy(im,kesik,xy,golge=.75,s=1.0):
    h,w=im.shape[:2]; kat=Image.new('RGBA',(w,h)); kat.paste(kesik,xy); a=np.asarray(kat.getchannel('A'),'f4')/255
    for sig,dx,dy,k in((6,4,7,.55),(34,18,30,golge)): 
        im=im*(1-k*kaydir(g(a,sig*s),int(dy*s),int(dx*s)))[...,None]
    p=np.asarray(kat.convert('RGB'),'f4'); return im*(1-a[...,None])+p*np.array((1.02,.985,.94))*a[...,None]
