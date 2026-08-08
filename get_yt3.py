import urllib.request
import re
html = urllib.request.urlopen("https://www.youtube.com/results?search_query=crime+scene+police+tape+loop+animation").read().decode()
for vid in re.findall(r"watch\?v=(\S{11})", html)[:5]:
    try:
        title = urllib.request.urlopen(f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={vid}&format=json").read().decode()
        if "tape" in title.lower() or "police" in title.lower():
            print(vid, title)
            break
    except:
        pass
