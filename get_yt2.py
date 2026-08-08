import urllib.request
import re
html = urllib.request.urlopen("https://www.youtube.com/results?search_query=crime+scene+tape+loop+background").read().decode()
video_ids = re.findall(r"watch\?v=(\S{11})", html)
print(video_ids[0] if video_ids else "")
