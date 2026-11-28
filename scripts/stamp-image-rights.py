"""Embed copyright, creator and licensor metadata (XMP + EXIF) into published images.

Usage (from the repository root, after adding or replacing images):

    python3 scripts/stamp-image-rights.py .                 # every image
    python3 scripts/stamp-image-rights.py . public/x.png    # only the files named

Re-saves every image under public/images (and the root icons and social
preview) with the rights notice. WebP and JPEG files are re-encoded, so run it
once on freshly exported images rather than repeatedly.

Google Images reads Creator, Credit Line, Copyright Notice, Web Statement of
Rights and Licensor URL from IPTC/XMP metadata and shows them with the image.
"""
import os, sys, io
from xml.sax.saxutils import escape
from PIL import Image, PngImagePlugin

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
SITE = "https://mebs.app"
YEAR = "2026"
STUDIO = "Mohameds Engineering and Build Studio (MEBS)"
EMAIL = "mebssoftware9@gmail.com"

def xmp(creator, rights, credit, title, terms):
    return f'''<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about=""
    xmlns:dc="http://purl.org/dc/elements/1.1/"
    xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
    xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"
    xmlns:plus="http://ns.useplus.org/ldf/xmp/1.0/">
   <dc:creator><rdf:Seq><rdf:li>{escape(creator)}</rdf:li></rdf:Seq></dc:creator>
   <dc:rights><rdf:Alt><rdf:li xml:lang="x-default">{escape(rights)}</rdf:li></rdf:Alt></dc:rights>
   <dc:title><rdf:Alt><rdf:li xml:lang="x-default">{escape(title)}</rdf:li></rdf:Alt></dc:title>
   <photoshop:Credit>{escape(credit)}</photoshop:Credit>
   <xmpRights:Marked>True</xmpRights:Marked>
   <xmpRights:WebStatement>{SITE}/image-use</xmpRights:WebStatement>
   <xmpRights:UsageTerms><rdf:Alt><rdf:li xml:lang="x-default">{escape(terms)}</rdf:li></rdf:Alt></xmpRights:UsageTerms>
   <plus:Licensor><rdf:Seq><rdf:li rdf:parseType="Resource">
    <plus:LicensorName>{escape(STUDIO)}</plus:LicensorName>
    <plus:LicensorURL>{SITE}/image-use#permission</plus:LicensorURL>
    <plus:LicensorEmail>{EMAIL}</plus:LicensorEmail>
   </rdf:li></rdf:Seq></plus:Licensor>
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>
<?xpacket end="w"?>'''.encode("utf-8")

def exif_for(creator, rights, title):
    e = Image.Exif()
    e[0x013B] = creator      # Artist
    e[0x8298] = rights.replace("©", "Copyright (c)")  # EXIF is ASCII-only
    e[0x010E] = title        # ImageDescription
    return e.tobytes()

def rights_for(path):
    name = os.path.basename(path)
    if "/team/" in path:
        return ("Mohamed Bangura", f"© {YEAR} Mohamed Bangura. All rights reserved.", "Mohamed Bangura / MEBS", "Mohamed Bangura, founder of MEBS")
    app = name.split("-")[0]
    title = name.rsplit(".", 1)[0].replace("-", " ")
    return (STUDIO, f"© {YEAR} {STUDIO}. All rights reserved.", "MEBS — mebs.app", title)

BRAND_TERMS = ("Protected brand asset of MEBS. Any use, reproduction or modification is strictly prohibited "
               f"without prior written permission from MEBS ({EMAIL}). See {SITE}/image-use")
CONTENT_TERMS = ("All rights reserved. No copying, modification or reuse without prior written permission from MEBS "
                 f"({EMAIL}). Appearing in search results grants no licence. See {SITE}/image-use")

def terms_for(path):
    name = os.path.basename(path)
    return BRAND_TERMS if ("icon" in name or "mark" in name) else CONTENT_TERMS

def stamp(path):
    creator, rights, credit, title = rights_for(path)
    terms = terms_for(path)
    im = Image.open(path); im.load()
    fmt = im.format
    x = xmp(creator, rights, credit, title, terms); ex = exif_for(creator, rights, title)
    if fmt == "WEBP":
        im.save(path, "WEBP", quality=82 if "icon" not in path else 90, method=6, exif=ex, xmp=x)
    elif fmt == "JPEG":
        im.save(path, "JPEG", quality=86, optimize=True, progressive=True, exif=ex, xmp=x)
    elif fmt == "PNG":
        info = PngImagePlugin.PngInfo()
        info.add_itxt("XML:com.adobe.xmp", x.decode("utf-8"))
        info.add_text("Copyright", rights); info.add_text("Author", creator); info.add_text("Title", title)
        info.add_text("Disclaimer", terms)
        im.save(path, "PNG", optimize=True, pnginfo=info, exif=ex)
    return fmt

ONLY = sys.argv[2:]
if ONLY:
    for p in ONLY:
        print(stamp(os.path.join(ROOT, p) if not os.path.isabs(p) else p), p)
    sys.exit(0)

for base in [os.path.join(ROOT, "public", "images", "apps"), os.path.join(ROOT, "public", "images", "team"), os.path.join(ROOT, "public", "images", "og")]:
    for dp, _, files in os.walk(base):
        for f in sorted(files):
            p = os.path.join(dp, f)
            print(stamp(p), os.path.relpath(p, ROOT), os.path.getsize(p))
for f in ["mebs-og.png", "mebs-icon.png", "mebs-mark.png", "icon-512.png", "icon-192.png", "icon-maskable-512.png"]:  # PNG: lossless
    p = os.path.join(ROOT, "public", f)
    print(stamp(p), f, os.path.getsize(p))
