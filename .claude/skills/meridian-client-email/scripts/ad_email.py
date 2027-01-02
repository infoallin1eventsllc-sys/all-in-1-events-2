#!/usr/bin/env python3
"""The email a new lead gets from 1 January 2027: one finished Meridian ad, no samples (Otis, 21 Dec 2026).

  python3 ad_email.py /abs/lead/lead.json          writes email.json beside it and fetches the ad's video

lead.json (never in git):
  {"business": "...", "location": "Katy, Texas", "to": "...", "greeting": "Hi Jordan,",
   "trade": "home|cleaning|remodel|realestate|garden|cafe|salon|auto|carwash|events|fashion|staffing|new|fitness|bbq|other", "opener": "One true sentence about their business.",
   "near": "optional: the closest trade, when their own kind has no ad",
   "avoid": ["price-ink"], "had": ["price-auto-red"], "ad": "optional: a fixed ad id",
   "followup": "optional, for a follow-up: what they got before, e.g. the samples I made for Joe's Plumbing"}
The ad is the closest one (Otis, 30 Dec 2026: "close to their product. If it does not match their product, it's okay. We'll
just pick the ad that's closest to them or that can relate to their business"): an ad made for their trade, picked at random
when there are several; if there is none left, one for the nearest trade (NEAR, or "near" in lead.json: the closest trade
for a business whose own kind has no ad, e.g. "trade": "other", "near": "salon" for a tattoo studio); last, one that suits
anyone. "avoid" lists the ad the lead just before got.
"had" lists the ads this business already received: it never gets the same ad again, not even in another color.
Then: pictures.cjs, build_email.py, preview.cjs, diagnose.py, as for every email. Library: assets/ads.json.
"""
import hashlib, json, os, random, subprocess, sys
KIT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHONE='281-882-9198'
TRADE={'home':'a home service business','remodel':'a remodeling business','realestate':'a real estate business','garden':'a landscaping business','cafe':'a food business','salon':'a salon','auto':'an auto repair or tire shop','carwash':'a car wash or detailing shop','cleaning':'a cleaning business','events':'an event','fashion':'a clothing brand','staffing':'a staffing agency','new':'a new business','fitness':'a gym or fitness studio','bbq':'a barbecue restaurant'}

# An ad that does not show the five tools says so in the email (the event planner ad shows a website, video ads, a live card and flyers).
FIVE={'makes':'websites, video ads, live digital business cards, an Agent CRM and a hiring portal','short':'websites, video ads, live cards, Agent CRM and hiring portal',
 'bullets':['A website built from your own photos, with your number on every screen.','Video ads sized for every app.','A live digital card: one tap to call or book.','An Agent CRM that drafts your follow-ups for you to approve, and a hiring portal that keeps every applicant on one board.'],
 'order':'You do not need all five. Tell me the one or two that would help you most, and I will build those around your business.','headline':'More calls, less busywork. Here is how it looks.'}

# The next closest kinds of business, in order, for when a business has had every ad of its own kind (a follow-up)
# or has no ad of its own. Claude's reading of "closest to them or that can relate" (Otis, 30 Dec 2026).
NEAR={'home':['remodel','garden'],'cleaning':['home','remodel'],'remodel':['realestate','home'],'realestate':['remodel'],'garden':['remodel','home'],
      'cafe':['bbq','events'],'bbq':['cafe','events'],'salon':['fitness','fashion'],'fitness':['salon'],'auto':['carwash'],'carwash':['auto'],
      'events':['cafe'],'fashion':['salon'],'staffing':[],'new':[],'other':[]}
def pick(ads,trade,avoid,fixed=None,had=(),near=None):
    """Closest first (Otis, 30 Dec 2026): an ad made for their kind of business; then one for the nearest kind; then one that suits anyone."""
    if fixed: return next(a for a in ads if a['id']==fixed)
    seen={a['title'] for a in ads if a['id'] in had}; new=lambda a: a['title'] not in seen and a['id'] not in had
    choose=lambda pool: random.choice([a for a in pool if a['id'] not in avoid] or pool)
    for t in [trade]+([near] if near else []):
        pool=[a for a in ads if t in a['trades'] and new(a)]
        if pool: return choose(pool)
    for t in NEAR.get(trade,[]):   # a neighbouring kind: only ads made to show that kind (the coast homes ad stays with real estate and builders)
        pool=[a for a in ads if a['shows']==t and new(a)]
        if pool: return choose(pool)
    pool=[a for a in ads if a['any'] and new(a)] or [a for a in ads if a['any'] and a['id'] not in had] or [a for a in ads if a['any']]
    return choose(pool)

def fetch(ad,cache):
    """The stored video, from Otis's Drive, checked against the approved file."""
    os.makedirs(cache,exist_ok=True); f=os.path.join(cache,ad['id']+'.mp4')
    good=lambda: os.path.isfile(f) and hashlib.sha256(open(f,'rb').read()).hexdigest()==ad['sha256']
    if not good(): subprocess.run(['curl','-sS','-L','--max-time','180','-o',f,f"https://drive.usercontent.google.com/download?id={ad['drive_id']}&export=download"],check=True)
    if not good(): sys.exit(f"{ad['id']}: the stored video is not the approved file")
    return f

def main():
    path=os.path.abspath(sys.argv[1]); base=os.path.dirname(path); L=json.load(open(path))
    ads=json.load(open(os.path.join(KIT,'assets','ads.json')))['ads']
    trade=L.get('trade','other'); ad=pick(ads,trade,set(L.get('avoid',[])),L.get('ad'),set(L.get('had',[])),L.get('near'))
    video=fetch(ad,os.environ.get('ADS_CACHE',os.path.join(base,'..','_ads')))
    X={**FIVE,**ad.get('email',{})}
    shows=TRADE.get(ad['shows'],'a small business')
    why=f"I picked this short ad for you because it shows what these tools look like for {shows}." if trade==ad['shows'] else "Here is a short ad that shows what these tools look like on the screen."
    if X.get('why') and trade==ad['shows']: why=X['why']   # an ad that tells a story instead of showing the tools says so
    biz=L['business']; subject=f"{biz}: a {ad['seconds']} second look at what we can build for you"
    if len(subject)>88: subject=f"What we can build for {biz}"[:88]
    c={'business':biz,'location':L.get('location',''),'to':L['to'],'ad_id':ad['id'],
     'subject':subject,'reply_subject':f'Quote request from {biz}','campaign':'ads2027',
     'headline':X['headline'],'greeting':L['greeting'],
     'intro':[f"My name is Otis Williams. I own Meridian Interface, a Katy studio that builds {X['makes']} for local businesses.",
              (L['opener'].strip()+' ' if L.get('opener') else '')+why],
     'quote_plain':f'Call now and get a quote at {PHONE}.','quote_bold':'Or reply and tell me what you would like, and I will send you a quote.',
     'item_word':'Watch this first','watermark_note':False,'card_qr':True,'flyer':True,
     'samples':[{'title':ad['title'],'text':f"{ad['seconds']} seconds, best with the sound on. Tap the picture to watch it.",
       'bullets':X['bullets'],
       'button':'Watch the ad','url':ad['url'],'video':video,'frame_at':0.2,'image':'pic-ad.jpg','image_name':'meridian-interface-ad.jpg','alt':f"Watch the Meridian Interface ad: {ad['title']}"}],
     'order_1':X['order'],
     'order_2':'Other designs and upgrades are available too. Tell me what you have in mind, and I will send you a quote for exactly that.',
     'closing_title':'Ready for a quote?','closing_bold':f'Call me at {PHONE} or reply to this email, tell me what you need, and I will send you a quote.','closing_rest':'There is no obligation.',
     'footer_note':'This is an advertisement from Meridian Interface. I found your business through its public website or listing. The business shown in the ad is an example. If you would rather not hear from me again, reply "no thanks" and I will not email you again.'}
    if L.get('followup'):
        c.update(subject=f'Following up: {biz}'[:88],headline='A quick follow-up, and a short ad for you.',
         intro=[f"This is Otis Williams from Meridian Interface. I wrote to you a little while ago about {L['followup'].strip().rstrip('.')}.",
                X['why'] if X.get('why') and trade==ad['shows'] else f"Here is a short ad that shows what my {X['short']} look like{' for '+shows if trade==ad['shows'] else ' on the screen'}."])
    json.dump(c,open(os.path.join(base,'email.json'),'w'),indent=1)
    print(f"{biz}: ad {ad['id']} ({'fits the trade' if trade==ad['shows'] else 'suits anyone'})")
if __name__=='__main__': main()
