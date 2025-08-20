from PIL import Image, ImageOps
import os

# Input file (square image recommended)
input_filename = "logo.png"

# Output folder
output_folder = "icons"
os.makedirs(output_folder, exist_ok=True)

# Chrome extension icon sizes
sizes = [
    (16, 16),   # Toolbar icon
    (32, 32),   # High DPI toolbar
    (48, 48),   # Extensions page
    (128, 128)  # Web Store
]

# Open the image (with transparency)
img = Image.open(input_filename).convert("RGBA")

# Remove excess transparent border
bbox = img.getbbox()
img_cropped = img.crop(bbox)

# Add padding so it fills most of the icon space
padding_ratio = 0.05  # 5% padding
max_dim = max(img_cropped.size)
padding = int(max_dim * padding_ratio)
img_padded = ImageOps.expand(img_cropped, border=padding, fill=(0, 0, 0, 0))

# Loop through target sizes and save
for width, height in sizes:
    resized_img = img_padded.resize((width, height), Image.LANCZOS)
    output_filename = os.path.join(output_folder, f"icon_{width}x{height}.png")
    resized_img.save(output_filename, format="PNG")
    print(f"✅ Saved: {output_filename}")

print("🎯 Icons adjusted and saved in /icons with better size fill")
