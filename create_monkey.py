#!/usr/bin/env python3
"""
Script to create a simple PNG image of a monkey
"""

from PIL import Image, ImageDraw

# Create a new image with white background
width, height = 400, 400
image = Image.new('RGB', (width, height), 'white')
draw = ImageDraw.Draw(image)

# Draw monkey face (brown circle)
face_color = (139, 90, 43)  # Brown
draw.ellipse([100, 100, 300, 300], fill=face_color, outline='black', width=2)

# Draw ears
ear_color = (139, 90, 43)
# Left ear
draw.ellipse([70, 120, 120, 170], fill=ear_color, outline='black', width=2)
# Right ear
draw.ellipse([280, 120, 330, 170], fill=ear_color, outline='black', width=2)

# Draw inner ears (lighter)
inner_ear_color = (210, 180, 140)
draw.ellipse([80, 130, 110, 160], fill=inner_ear_color)
draw.ellipse([290, 130, 320, 160], fill=inner_ear_color)

# Draw face area (lighter brown oval)
face_inner_color = (210, 180, 140)
draw.ellipse([130, 180, 270, 280], fill=face_inner_color)

# Draw eyes
eye_white = 'white'
eye_black = 'black'
# Left eye
draw.ellipse([150, 170, 180, 200], fill=eye_white, outline='black', width=2)
draw.ellipse([160, 180, 170, 190], fill=eye_black)
# Right eye
draw.ellipse([220, 170, 250, 200], fill=eye_white, outline='black', width=2)
draw.ellipse([230, 180, 240, 190], fill=eye_black)

# Draw nose
nose_color = (101, 67, 33)
draw.ellipse([185, 210, 215, 235], fill=nose_color, outline='black', width=2)

# Draw nostrils
draw.ellipse([190, 218, 196, 227], fill='black')
draw.ellipse([204, 218, 210, 227], fill='black')

# Draw mouth (smile)
draw.arc([170, 230, 230, 270], start=0, end=180, fill='black', width=3)

# Draw eyebrows
draw.arc([145, 155, 185, 175], start=180, end=360, fill='black', width=2)
draw.arc([215, 155, 255, 175], start=180, end=360, fill='black', width=2)

# Save the image
image.save('public/monkey.png')
print("Monkey PNG created successfully at public/monkey.png")
