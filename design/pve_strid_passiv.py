# Genomspelad strid: paladin 20 mot fiende 24 (skicklig spelare), väntevärden per sekund
from pve_modell import *
d=4;L,hp0,dmg0,xp0=mob(d)
mhp=hp0*PVE_HP*HP_L[d];raw=dmg0*DMG_L[d];red=P['defn']/(P['defn']+K_ARM*L)
hit=raw*(1-red);you=YOU_L[d]
auto=P['D']*1.2*(1+P['crit'])/0.48*AUTO_UP*you
hl=1.4*P['D']*(1+P['crit'])*you;ham=2*P['D']*(1+P['crit'])*you
print('fiendens liv %.0f, slag efter rustning %.1f (block halverar), autoDPS %.0f, HL %.0f, hammare %.0f'%(mhp,hit,auto,hl,ham))
hp=P['hp'];m=mhp;mana=P['mana'];t=0;dt=.1
nxt_sw=1.1;hl_cd=0;ham_cd=0;stun=0;heal_ch=None;sp_next=6.0;sp_wind=None;healed=False;log=[]
sw=0
blk=[3,7,11];crt=[5,9]   # (T) vilka slag som blockeras (~22 %), deterministiskt för läsbarhet
while t<40 and m>0 and hp>0:
  t=round(t+dt,1)
  m-=auto*dt
  mana=min(P['mana'],mana+P['mreg']*dt)
  hl_cd-=dt;ham_cd-=dt;stun-=dt
  if hl_cd<=0 and mana>=20:
    hl_cd=2.5;mana-=20;m-=hl;h=min(P['hp']-hp,HL_HEAL*P['hp']);hp+=h;log.append((t,'Heligt ljus: %d skada, läker %d'%(hl,h)))
  # Återhämtning vid 50 %
  if not healed and heal_ch is None and m<mhp*.5:
    heal_ch=t+2.0;log.append((t,'FIENDEN börjar kanalisera Återhämtning (2,0 s, grönt sken)'))
  if ham_cd<=0 and heal_ch is None and not healed and m>mhp*.5:
    ham_cd=10;stun=2.5;mana-=15;m-=ham;log.append((t,'Rättvisans hammare direkt (fel läge): %d skada, bedövar 2,5 s'%ham))
  if heal_ch is not None and t>=heal_ch:
    m+=mhp*.15;heal_ch=None;healed=True;log.append((t,'Återhämtning klar: fienden läker %d'%(mhp*.15)))
  if False:
    ham_cd=10;stun=2.5;mana-=15;m-=ham;log.append((t,'Rättvisans hammare: %d skada, AVBRYTER och bedövar 2,5 s'%ham));heal_ch=None;healed=True
  if sp_wind is None and t>=sp_next and stun<=0:
    sp_wind=t+1.2;log.append((t,'FIENDEN lyfter armarna: Krossande slag om 1,2 s (röd kon på marken)'))
  if sp_wind is not None and t>=sp_wind:
    hp-=raw*2.5*(1-red);log.append((t,'Krossande slag TRÄFFAR: -%d HP'%(raw*2.5*(1-red))));sp_wind=None;sp_next=t+8;nxt_sw=t+1.1
  if stun<=0 and sp_wind is None and t>=nxt_sw:
    sw+=1;dmg=hit*(.5 if sw in blk else 1)*(1.5 if sw in crt else 1);hp-=dmg;nxt_sw=t+1.1;log.append((t,'slag %d: -%d HP%s'%(sw,dmg,' (blockerat)' if sw in blk else '')))
  elif stun>0: nxt_sw=max(nxt_sw,t+.1)
  if int(t*10)%10==0: log.append((t,'— läge: du %d/%d HP, mana %d · fienden %d/%d (%d %%)'%(max(0,hp),P['hp'],mana,max(0,m),mhp,max(0,m)/mhp*100)))
print('slut efter %.1f s: du %d HP, fienden %d'%(t,hp,max(0,m)))
for tt,s in log:print('%5.1f  %s'%(tt,s))
