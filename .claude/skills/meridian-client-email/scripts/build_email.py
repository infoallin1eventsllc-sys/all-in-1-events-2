#!/usr/bin/env python3
"""Build a Meridian Interface client email from one JSON file.

  python3 build_email.py /abs/path/email.json

Writes next to the JSON file, in out/:
  final.html        the htmlBody for Gmail (pictures as cid:attN)
  preview.html      the same email with local pictures, for looking at in a browser
  body.txt          the plain-text version
  attachments.json  the inline pictures in order, as Gmail file references
  subject.txt       the subject line
"""
import hashlib, html, json, os, sys

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INK='#0f172a'; BODY='#191c1f'; MUTED='#475569'; LINE='#e2e8f0'; SURF='#f7f9fd'; ACC='#2563eb'
F="font-family:Arial,Helvetica,sans-serif"
PHONE='281-882-9198'; EMAIL='otis@meridianinterface.com'; SITE='https://meridianinterface.com'
# The site link in every email carries tags so PostHog can count visits from emails (13 Dec 2026).
SITE_LINK=SITE+'/?utm_source=email&utm_medium=outreach&utm_campaign='   # + the email's "campaign" (samples until 2026, ads from 2027)
# Postal mailing address for the footer (US CAN-SPAM). One line in postal-address.txt next to SKILL.md;
# empty until Otis gives one. diagnose.py holds every business send (HOLD) while it is empty.
_ap=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'postal-address.txt')
ADDRESS=(open(_ap).read().strip() if os.path.isfile(_ap) else '')
CARD_A='https://meridianinterface.com/card/'; CARD_B='https://meridianinterface.com/card/?v=b'; VCARD='https://meridianinterface.com/card/otis-williams.vcf'   # the file the QR code downloads: his contact with photo
QUOTE_PLAIN='The samples are free, with no obligation.'
QUOTE_BOLD='If you like what you see, reply and tell me which ones you like, and I will send you a quote.'

def e(t): return html.escape(str(t), quote=True).replace('&#x27;','&#39;')
def btn(href,label,bg=INK):
    return (f'<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate"><tr>'
            f'<td bgcolor="{bg}" style="background:{bg};border-radius:6px"><a href="{e(href)}" style="display:inline-block;padding:12px 20px;{F};font-size:14px;line-height:18px;font-weight:bold;color:#ffffff;text-decoration:none;white-space:nowrap">{e(label)}</a></td></tr></table>')
def eyebrow(t): return f'<div style="{F};font-size:11px;line-height:14px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:{ACC};padding-bottom:6px">{e(t)}</div>'
def h2(t): return f'<div style="{F};font-size:20px;line-height:26px;font-weight:bold;color:{INK};padding-bottom:8px">{e(t)}</div>'
def p(t,extra='',raw=False): return f'<p style="margin:0 0 14px 0;{F};font-size:15px;line-height:23px;color:{BODY};{extra}">{t if raw else e(t)}</p>'
def ul(items):
    if not items: return ''
    return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 4px 0">'+''.join(
      f'<tr><td valign="top" style="{F};font-size:15px;line-height:23px;color:{ACC};padding:0 8px 6px 0">&#8226;</td><td valign="top" style="{F};font-size:15px;line-height:23px;color:{BODY};padding:0 0 6px 0">{e(i)}</td></tr>' for i in items)+'</table><div style="height:10px;line-height:10px;font-size:0">&nbsp;</div>'
def rule(): return f'<tr><td style="padding:0 28px"><div style="border-top:1px solid {LINE};font-size:0;line-height:0">&nbsp;</div></td></tr>'
def sec(inner,pad='26px 28px 26px 28px'): return f'<tr><td style="padding:{pad}">{inner}</td></tr>'
def nowrap(t): return f'<span style="white-space:nowrap">{t}</span>'

def main():
    cfg_path=os.path.abspath(sys.argv[1]); base=os.path.dirname(cfg_path); c=json.load(open(cfg_path))
    out=os.path.join(base,'out'); os.makedirs(out,exist_ok=True)
    biz=c['business']; samples=c.get('samples',[]); n=len(samples)
    label=c.get('item_word','Sample')
    cards=c.get('show_cards',True); qrcard=cards and c.get('card_qr',False); flyer=qrcard and c.get('flyer',False); order=c.get('made_to_order',True)
    quote_plain=c.get('quote_plain',QUOTE_PLAIN); quote_bold=c.get('quote_bold',QUOTE_BOLD)
    reply='mailto:'+EMAIL+'?subject='+ (c.get('reply_subject') or f'Quote request from {biz}').replace('%','%25').replace(' ','%20').replace("'",'%27').replace('&','%26')

    imgs=[('meridian-interface-logo.png',os.path.join(KIT,'assets','logo-plate.png'))]
    for i,s in enumerate(samples):
        path=s['image'] if os.path.isabs(s['image']) else os.path.join(base,s['image'])
        imgs.append((s.get('image_name') or f'{label.lower()}-{i+1}{os.path.splitext(path)[1]}',path))
    if flyer:   # the flyer carries his card and its QR code, so it is the one picture of this section
        imgs.append(('meridian-interface-flyer.jpg',os.path.join(KIT,'assets','otis-flyer.jpg')))
    elif cards:
        imgs.append(('otis-williams-card.jpg',os.path.join(KIT,'assets','otis-card.jpg')))
        imgs.append(('otis-williams-card-qr.png',os.path.join(KIT,'assets','otis-card-qr.png')) if qrcard else ('otis-williams-animated-card.jpg',os.path.join(KIT,'assets','otis-card-animated.jpg')))
    imgs.append(('otis-williams.jpg',os.path.join(KIT,'assets','otis-face.jpg')))
    for _,pth in imgs:
        if not os.path.isfile(pth): sys.exit(f'Missing picture: {pth}')

    def build(I):
        o=[]
        o.append('<div style="margin:0;padding:0;background:#eef1f6">')
        o.append('<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef1f6" style="background:#eef1f6"><tr><td align="center" style="padding:24px 12px">')
        o.append(f'<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:600px;background:#ffffff;border:1px solid {LINE};border-radius:10px">')
        loc=f'<br>{e(c["location"])}' if c.get('location') else ''
        o.append(f'<tr><td style="padding:20px 28px 16px 28px;border-bottom:3px solid {INK}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>'
          f'<td valign="middle" width="150"><a href="{SITE}"><img src="{I(0)}" width="150" height="94" alt="Meridian Interface" style="display:block;border:0"></a></td>'
          f'<td valign="middle" align="right" style="{F};font-size:12px;line-height:17px;color:{MUTED}">Prepared for<br><b style="color:{INK};font-size:14px">{e(biz)}</b>{loc}</td></tr></table></td></tr>')
        box=(f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>'
          f'<td bgcolor="{SURF}" style="background:{SURF};border-left:3px solid {ACC};padding:14px 16px;{F};font-size:15px;line-height:23px;color:{INK}">{e(quote_plain).replace('281-882-9198','<span style="white-space:nowrap">281-882-9198</span>')} <b>{e(quote_bold)}</b></td></tr></table>')
        o.append(sec(f'<div style="{F};font-size:24px;line-height:31px;font-weight:bold;color:{INK};padding-bottom:14px">{e(c["headline"])}</div>'
          + p(c['greeting']) + ''.join(p(t) for t in c['intro']) + box,'28px 28px 26px 28px'))
        k=1
        for i,s in enumerate(samples):
            o.append(rule())
            eb=eyebrow(f'{label} {i+1} of {n}') if n>1 else eyebrow(label)
            pic=I(k); k+=1; alt=e(s.get('alt') or f'Open: {s["title"]} for {biz}')
            if s.get('layout','side')=='wide':
                o.append(sec(eb+h2(s['title'])+p(s['text'])
                  + f'<a href="{e(s["url"])}"><img src="{pic}" width="544" alt="{alt}" style="display:block;border:0;width:100%;max-width:544px;height:auto;border-radius:8px"></a>'
                  + '<div style="height:14px;line-height:14px;font-size:0">&nbsp;</div>' + ul(s.get('bullets')) + btn(s['url'],s['button'])))
            else:
                o.append(sec(f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>'
                  f'<td valign="top" width="40%" style="width:40%;padding:0 18px 0 0"><a href="{e(s["url"])}"><img src="{pic}" width="210" alt="{alt}" style="display:block;border:0;width:100%;max-width:210px;height:auto;border-radius:10px"></a></td>'
                  f'<td valign="top" width="60%" style="width:60%">{eb+h2(s["title"])+p(s["text"])+ul(s.get("bullets"))+btn(s["url"],s["button"])}</td></tr></table>'))
        if cards:
            def col(pic,href,title,line,pad):
                return (f'<td valign="top" width="50%" style="width:50%;padding:{pad}">'
                  f'<a href="{href}"><img src="{pic}" width="250" alt="{title}: Otis Williams, Meridian Interface live digital business card" style="display:block;border:0;width:100%;max-width:250px;height:auto;border-radius:12px"></a>'
                  f'<div style="{F};font-size:15px;line-height:21px;font-weight:bold;color:{INK};padding:12px 0 2px 0">{title}</div>'
                  f'<div style="{F};font-size:14px;line-height:20px;color:{MUTED};padding:0 0 10px 0">{line}</div>'
                  f'<a href="{href}" style="{F};font-size:14px;line-height:20px;font-weight:bold;color:{ACC};text-decoration:underline">Open this card</a></td>')
            o.append(rule())
            if flyer:   # Otis, 30 Dec 2026: "add my flyer to the ad email ... flyer that has my digital business card on it"
                o.append(sec(eyebrow('After the ad')+h2('My flyer and digital card')
                  + p('Keep my number for when you need it. On a phone, tap the flyer to open my card. On a computer, point your phone camera at the code.')
                  + f'<a href="{CARD_A}"><img src="{I(k)}" width="544" alt="Meridian Interface flyer: Get your business noticed. Websites, video ads, digital business cards, Agent CRM and hiring portals. Scan the code or tap to open the Otis Williams digital card. Call now and get a quote, {PHONE}." style="display:block;border:1px solid {LINE};width:100%;max-width:544px;height:auto;border-radius:10px"></a>'
                  + '<div style="height:16px;line-height:16px;font-size:0">&nbsp;</div>'
                  + '<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>'
                  + f'<td valign="middle">{btn(VCARD,"Save my card",ACC)}</td>'
                  + f'<td valign="middle" style="padding:0 0 0 18px"><a href="{CARD_A}" style="{F};font-size:14px;line-height:20px;font-weight:bold;color:{ACC};text-decoration:underline">Open my live card</a></td></tr></table>'))
                k-=1   # one picture here, not two
            elif qrcard:   # the ad emails (Otis, 21 Dec 2026): his card with a QR code that downloads it, right after the ad
                o.append(sec(eyebrow('After the ad')+h2('Save my digital card')
                  + p('Keep my number for when you need it. On a phone, tap the button. On a computer, point your phone camera at the code.')
                  + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>'
                  + f'<td valign="top" width="50%" style="width:50%;padding:0 12px 0 0"><a href="{CARD_A}"><img src="{I(k)}" width="250" alt="Otis Williams, Meridian Interface live digital business card" style="display:block;border:0;width:100%;max-width:250px;height:auto;border-radius:12px"></a></td>'
                  + f'<td valign="top" width="50%" style="width:50%;padding:0 0 0 12px"><a href="{VCARD}"><img src="{I(k+1)}" width="210" alt="QR code: scan to download the Otis Williams contact card" style="display:block;border:1px solid {LINE};width:100%;max-width:210px;height:auto;border-radius:10px"></a>'
                  + f'<div style="{F};font-size:15px;line-height:21px;font-weight:bold;color:{INK};padding:12px 0 12px 0">Scan to download my card</div>'
                  + btn(VCARD,'Save my card',ACC)
                  + f'<div style="{F};font-size:14px;line-height:20px;color:{MUTED};padding:14px 0 6px 0">Or see it live, with our commercial playing.</div>'
                  + f'<a href="{CARD_A}" style="{F};font-size:14px;line-height:20px;font-weight:bold;color:{ACC};text-decoration:underline">Open my live card</a></td></tr></table>'))
            else:
                o.append(sec(eyebrow('See it live')+h2('Try my own cards on your phone')
                  + p('These are my Meridian Interface digital business cards, live right now. Open one, tap the buttons and turn on the video sound.')
                  + '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>'
                  + col(I(k),CARD_A,'My business card','With our commercial playing on it.','0 9px 0 0')
                  + col(I(k+1),CARD_B,'My animated card','The same card with an animated ad.','0 0 0 9px') + '</tr></table>'))
            k+=2
        if order:
            o.append(rule())
            o.append(sec(eyebrow('Made to order')+h2('Want something different?')
              + p(c.get('order_1','Every sample here is a starting point. If you would like upgrades or a different style of design, Meridian Interface can do that.'))
              + p(c.get('order_2','Whether you want a website, digital business cards, video ads or all three, tell me what you have in mind. I will build it for you and send you a quote for exactly what you asked for.'),'margin-bottom:0;')))
        close_bold=c.get('closing_bold',f'Reply to this email or call me at {PHONE}, tell me which samples you like, and I will send you a quote.')
        close_rest=c.get('closing_rest','The samples are free and there is no obligation.')
        o.append(f'<tr><td style="padding:0 28px 28px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>'
          f'<td bgcolor="{INK}" style="background:{INK};border-radius:8px;padding:22px 22px 22px 22px">'
          f'<div style="{F};font-size:20px;line-height:26px;font-weight:bold;color:#ffffff;padding-bottom:8px">{e(c.get("closing_title","Like what you see?"))}</div>'
          f'<div style="{F};font-size:15px;line-height:23px;color:#e2e8f0;padding-bottom:16px"><b style="color:#ffffff">{e(close_bold).replace(PHONE,nowrap(PHONE))}</b> {e(close_rest)}</div>'
          f'{btn(reply,c.get("closing_button","Reply for a quote"),ACC)}'
          f'<div style="{F};font-size:14px;line-height:20px;color:#e2e8f0;padding-top:14px">Or call <b style="color:#ffffff;white-space:nowrap">{PHONE}</b></div></td></tr></table></td></tr>')
        o.append(f'<tr><td style="padding:0 28px 24px 28px"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>'
          f'<td valign="top" style="padding:0 14px 0 0"><img src="{I(k)}" width="56" height="56" alt="Otis Williams" style="display:block;border:0;border-radius:28px"></td>'
          f'<td valign="top" style="{F};font-size:14px;line-height:21px;color:{BODY}">Thank you for your time,<br><b style="color:{INK};font-size:15px">Otis Williams</b><br>Meridian Interface<br>'
          f'{nowrap(PHONE)}<br><a href="mailto:{EMAIL}" style="color:{ACC}">{EMAIL}</a><br><a href="{SITE_LINK}{e(c.get("campaign","samples"))}" style="color:{ACC}">meridianinterface.com</a></td></tr></table></td></tr>')
        wm='Each sample carries a SAMPLE watermark, which comes off in the final version.<br><br>' if c.get('watermark_note',True) else ''
        foot=c.get('footer_note','These samples were made by Meridian Interface using photos and information from your public website. If you would rather not hear from me again, reply "no thanks" and I will not email you again.')
        o.append(f'<tr><td bgcolor="{SURF}" style="background:{SURF};border-top:1px solid {LINE};border-radius:0 0 10px 10px;padding:16px 28px;{F};font-size:12px;line-height:18px;color:#64748b">{wm}'
          f'Meridian Interface &nbsp;|&nbsp; '+(e(ADDRESS)+' &nbsp;|&nbsp; ' if ADDRESS else '')+f'<a href="mailto:{EMAIL}" style="color:#64748b">{EMAIL}</a><br>{e(foot)}</td></tr>')
        o.append('</table></td></tr></table></div>')
        return '\n'.join(o)

    final=build(lambda i: f'cid:att{i}')
    preview='<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Email preview</title></head><body style="margin:0">'+build(lambda i: 'file://'+imgs[i][1])+'</body></html>'
    t=[c['greeting'],'']+sum(([x,''] for x in c['intro']),[])+[f'{quote_plain} {quote_bold}','']
    for i,s in enumerate(samples):
        head=f'{label} {i+1} of {n}: {s["title"]}' if n>1 else s['title']
        t+=[head.upper(),s['text']]+[f'- {b}' for b in s.get('bullets',[])]+[s['url'],'']
    if flyer: t+=['MY FLYER AND DIGITAL CARD','Keep my number for when you need it.',f'Open my digital card: {CARD_A}',f'Save my card to your contacts: {VCARD}','']
    elif qrcard: t+=['SAVE MY DIGITAL CARD','Keep my number for when you need it.',f'Download my card to your contacts: {VCARD}',f'Open my live card: {CARD_A}','']
    elif cards: t+=['SEE IT LIVE: MY OWN CARDS','These are my Meridian Interface digital business cards, live right now. Open one, tap the buttons and turn on the video sound.',f'My business card: {CARD_A}',f'My animated card: {CARD_B}','']
    if order: t+=['WANT SOMETHING DIFFERENT?',c.get('order_1','Every sample here is a starting point. If you would like upgrades or a different style of design, Meridian Interface can do that.')+' '+c.get('order_2','Whether you want a website, digital business cards, video ads or all three, tell me what you have in mind. I will build it for you and send you a quote for exactly what you asked for.'),'']
    t+=[c.get('closing_title','Like what you see?').upper(),f'{close_bold_plain(c)} {c.get("closing_rest","The samples are free and there is no obligation.")}','','Thank you for your time,','Otis Williams','Meridian Interface',f'{PHONE} | {EMAIL} | meridianinterface.com','']
    if c.get('watermark_note',True): t+=['Each sample carries a SAMPLE watermark, which comes off in the final version.','']
    t+=['Meridian Interface | '+(ADDRESS+' | ' if ADDRESS else '')+EMAIL,c.get('footer_note','These samples were made by Meridian Interface using photos and information from your public website. If you would rather not hear from me again, reply "no thanks" and I will not email you again.')]
    atts=[{'filename':nm,'mimeType':'image/png' if pth.endswith('.png') else 'image/jpeg','inline':True,
           'content':'sha256:'+hashlib.sha256(open(pth,'rb').read()).hexdigest()+':'+pth} for nm,pth in imgs]
    for name,data in (('final.html',final),('preview.html',preview),('body.txt','\n'.join(t)+'\n'),('subject.txt',c['subject']+'\n'),('attachments.json',json.dumps(atts,indent=1))):
        open(os.path.join(out,name),'w').write(data)
    print(f'Built {out}: html {len(final.encode())} bytes, {len(atts)} inline pictures')

def close_bold_plain(c): return c.get('closing_bold',f'Reply to this email or call me at {PHONE}, tell me which samples you like, and I will send you a quote.')
if __name__=='__main__': main()
