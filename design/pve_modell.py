# Mörkervalv PvE-modell: paladin nivå 20 (Helig) mot en vanlig fiende på nivå 20+d
import math
P=dict(L=20,hp=600,D=150,defn=300,crit=.05,block=.22,dodge=.03,mana=400,mreg=7)
AUTO_UP=.70          # (T) andel av tiden autoattacken träffar (rörelse, sikte)
def player_dps():
  auto=P['D']*1.2*(1+P['crit'])/0.48*AUTO_UP      # kombo var 3:e slag x1,6 => snitt x1,2
  hl=1.4*P['D']*(1+P['crit'])/2.5                  # Heligt ljus, föreslagen nedkylning 2,5 s
  ham=2*P['D']*(1+P['crit'])/10                     # Rättvisans hammare
  return auto,hl,ham
PVE_HP=8.5           # (T) global PvE-livsfaktor
K_ARM=30             # (T) rustningskonstant per fiendenivå: red = def/(def+30*L)
HL_HEAL=.12          # (T) Heligt ljus läker 12 % (idag 42 %)
HP_L=[1,1.08,1.17,1.28,1.42,1.60]
DMG_L=[1,1.08,1.18,1.32,1.60,1.85]
YOU_L=[1,.98,.95,.91,.85,.78]
CRIT_L=[.05,.06,.08,.10,.13,.16]
XP_L=[1,1.12,1.26,1.42,1.60,1.80]
SEARCH=6.0           # (T) sekunder att gå till nästa fiende
B=dict(hp=48,dmg=10,xp=20)   # Sumpkrok, en typisk vanlig fiende
def mob(d):
  L=P['L']+d
  hp0=B['hp']*(1+.35*(L-1)); dmg0=B['dmg']*(1+.25*(L-1)); xp0=B['xp']*(1+.3*(L-1))
  return L,hp0,dmg0,xp0
def fight(d,skilled):
  L,hp0,dmg0,xp0=mob(d)
  hp=hp0*PVE_HP*HP_L[d]; raw=dmg0*DMG_L[d]
  red=P['defn']/(P['defn']+K_ARM*L)
  per=raw*(1-red)*(1-P['block']*.5)*(1-P['dodge'])*(1+.5*CRIT_L[d])
  dps_in=per/1.1
  a,h,m=player_dps();dps=(a+h+m)*YOU_L[d]
  ttk=hp/dps
  extra=0
  if d>=4 and not skilled: ttk+=hp*.15/dps; extra=1   # Återhämtning hinner läka 15 %
  stun=2.5 if skilled and d>=3 else 0                 # hammaren används till avbrott/stun
  t_hit=max(0,ttk-stun)
  inc=dps_in*t_hit
  spec=0
  if d>=3:
    n=int((ttk-6)//8)+1 if ttk>6 else 0
    one=raw*2.5*(1-red)
    spec=0 if skilled else n*one
  enr=0
  if d>=5: enr=inc*.25*.25   # raseri sista 25 %: +25 % skada
  inc+=spec+enr
  heal=math.floor(ttk/2.5)*HL_HEAL*P['hp']
  shield=0
  if skilled and d>=5: shield=min(4,t_hit)*dps_in  # Gudomlig sköld 4 s (bara +5; nedkylning 60 s räcker inte till varje +4-strid)
  net=inc-heal-shield
  return dict(L=L,hp=hp,raw=raw,red=red,per=per,dps_in=dps_in,dps=dps,ttk=ttk,inc=inc,spec=spec,heal=heal,shield=shield,net=net,xp=xp0*XP_L[d])
def xp_h(f):
  rec=max(0,f['net'])/25.0      # (T) återhämtning med Heligt ljus utanför strid, ~25 HP/s begränsat av mana
  t=f['ttk']+SEARCH+rec
  return f['xp']/t*3600,t
if __name__=='__main__':
  a,h,m=player_dps();print('spelarens DPS: auto %.0f + Heligt ljus %.0f + hammare %.0f = %.0f'%(a,h,m,a+h+m))
  print('d L   HP     rå  red   per   in/s  din/s  TTK  passiv%  skicklig%  xp   xp/h(skickl)')
  for d in range(6):
    fp=fight(d,False);fs=fight(d,True);xh,t=xp_h(fs if d>=3 else fp)
    print('%d %d %6.0f %5.1f %.3f %5.1f %5.1f %6.0f %5.1f %7.0f%% %8.0f%% %5.0f %7.0f'%(d,fp['L'],fp['hp'],fp['raw'],fp['red'],fp['per'],fp['dps_in'],fp['dps'],fs['ttk'],100*fp['net']/P['hp'],100*fs['net']/P['hp'],fp['xp'],xh))
  # tid till nivå 60
  need=lambda l:math.floor(40*l**1.6)
  tot=0
  for l in range(1,60):
    xpk=B['xp']*(1+.3*(l-1));t=8+SEARCH+2
    tot+=need(l)/(xpk/t)
  print('nivå 1-60 på samma nivå: %.1f timmar (ca %d min per nivå i snitt)'%(tot/3600,tot/60/59))
  print('nivå 20->21: need %d, %.1f min'%(need(20),need(20)/(B['xp']*(1+.3*19)/16)/60))
