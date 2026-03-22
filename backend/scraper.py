import requests
import re
import urllib.parse
import random

def get_playlist(mood, language="english"):
    mood = mood.lower()
    language = language.lower()
    
    # We add 'songs audio' to get better music results rather than videos
    query = f"{language} {mood} songs audio track"
    encoded_query = urllib.parse.quote(query)
    url = f"https://www.youtube.com/results?search_query={encoded_query}"
    
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
    }
    
    playlist = []
    
    try:
        res = requests.get(url, headers=headers, timeout=10)
        # Extract video IDs from ytInitialData or HTML
        video_ids = re.findall(r'"videoId":"(.{11})"', res.text)
        
        # Deduplicate and occasionally shuffle the top 10 to give feeling of random picking as requested
        unique_ids = []
        for vid in video_ids:
            if vid not in unique_ids:
                unique_ids.append(vid)
        
        # Take up to 15, shuffle them slightly, then pick 5
        top_ids = unique_ids[:15]
        random.shuffle(top_ids)
        final_ids = top_ids[:5]
        
        lang_display = language.capitalize()
        mood_display = mood.capitalize()
        
        for i, vid in enumerate(final_ids):
            playlist.append({
                "title": f"YouTube Auto: {lang_display} {mood_display} Track {i+1}",
                "artist": "YouTube Search",
                "embed": f"https://www.youtube.com/embed/{vid}"
            })
            
    except Exception as e:
        print(f"Scraping error: {e}")
        
    # Fallback to hardcoded distinct generic IDs if the scraping failed completely
    if len(playlist) < 5:
        playlist = []
        bases = [
            "jfKfPfyJRdk", "4xDzrX28EqI", "ru0K8uYEZWw", "p1N2l34R7L8", "ybaQe7-tY9I"
        ]
        lang_display = language.capitalize()
        mood_display = mood.capitalize()
        for i in range(5):
            playlist.append({
                "title": f"Fallback {lang_display} {mood_display} Track {i+1}",
                "artist": "Fallback Audio",
                "embed": f"https://www.youtube.com/embed/{bases[i]}"
            })
            
    return playlist


