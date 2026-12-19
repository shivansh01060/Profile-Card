# Shivansh Narayan

An interactive profile presentation with a mountain landscape, cursor-responsive name typography, and a hanging ID card that flips to reveal technical skills.

## Run locally

Open `index.html` in a modern browser. Keep the image files in the same folder. No build step or package installation is required.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup, styles, and interaction logic |
| `landscape.jpg` | Full-screen landscape background |
| `card-background.png` | Artwork used on the card |
| `profile-photo.jpeg` | Source image for the circular profile crop |
| `.gitignore` | Local files excluded from Git |

## Interaction and customization

- Hover over the card on a mouse or click/tap it to flip.
- The reverse side reveals the skills with a letter shuffle and bold italic script styling.
- Move the pointer to animate the name. Reduced-motion preferences are respected.
- Edit the `profile` object in the script inside `index.html` to change the name, role, and skills.
- Replace the image files using the same filenames, or update their references in the HTML and CSS.

## Prompt history

The following prompts are recorded in chronological order. Later requests refine or supersede earlier design choices. Attachment names identify the supplied references.

### 1. Original reference-video brief

Attachment: WhatsApp Video 2026-12-19 at 1.52.56 PM.mp4

<details>
<summary>Full original prompt</summary>

I have attached a reference video. I want you to recreate the visual composition, layout, animations, lighting, and overall presentation shown in that video as closely as possible.

IMPORTANT: Do not create a generic portfolio website or a conventional profile card. The reference video is the design specification.

##### 1. Overall Environment

Recreate the scene with:
- A dark black background.
- Deep purple and magenta ambient lighting.
- A glowing pink/purple light source in the background on the right.
- A black reflective desk or platform.
- A realistic, slightly angled laptop placed on the desk.
- Subtle reflections and shadows to create a premium 3D environment.

The overall aesthetic should look like a high-end 3D designer portfolio presentation.

##### 2. Laptop and Screen

Create a realistic laptop with:
- A visible keyboard and trackpad.
- A slightly tilted screen facing the viewer.
- A thin dark bezel.
- A clean white interface displayed on the screen.

The laptop should be the main visual focus of the scene.

##### 3. Portfolio Screen Design

The laptop screen should reproduce the minimal white layout shown in the reference.

Include:
- A small heading in the upper-left corner.
- A small description in the upper-right corner.
- A large, oversized name typography positioned along the bottom of the screen.

Use my name:

SHIVANSH NARAYAN

Use a light lavender/purple color for the oversized name typography.

Keep the typography clean, modern, and minimal.

##### 4. Hanging Profile ID Card

This is the most important element.

In the middle of the laptop screen, create a small physical-looking identity card hanging from a black lanyard.

The card should:
- Hang vertically from the upper-middle portion of the laptop screen.
- Have rounded corners.
- Have a realistic ID-card appearance.
- Include a dedicated placeholder for my profile photograph.
- Display my name: Shivansh Narayan.
- Display my designation: Software Engineer.

The lanyard should look like an actual physical strap with a metallic attachment connecting it to the ID card.

Add subtle shadows to make the card look like it is physically hanging in front of the laptop screen.

##### 5. Interactive 3D Flip Animation

Make the hanging ID card interactive.

When someone clicks the card or hovers over it, it should smoothly rotate 180 degrees around its vertical axis.

FRONT OF THE CARD:
- Profile photograph placeholder.
- Shivansh Narayan.
- Software Engineer.

BACK OF THE CARD:

Display only these three technical skills:

1. JavaScript & Data Structures and Algorithms (DSA)
2. Full-Stack Development (React.js, Next.js, Node.js)
3. Database Management (MongoDB, SQL, Supabase)

Make the reverse side visually consistent with the front.

The card should have a realistic 3D flipping animation, with proper perspective, shadows, and smooth transitions.

Ensure the flip works on both desktop and mobile devices.

##### 6. Animated Typography Above the Laptop

Recreate the large white animated typography shown at the top of the reference video.

The text should appear progressively, word by word, creating a cinematic introduction.

Use a similar visual treatment to the reference:
- Bold uppercase typography.
- White text.
- Large font size.
- Left-aligned positioning.
- Smooth word-by-word reveal animation.

Do not let this typography overpower the laptop.

##### 7. Lighting and Animations

Pay particular attention to:
- Purple ambient lighting.
- Pink neon glow.
- Reflections on the desk.
- Realistic laptop shadows.
- Subtle movement in the hanging lanyard.
- Smooth ID-card flip animation.
- Cinematic camera positioning.

The final scene should closely resemble the reference video's composition rather than looking like a flat webpage.

##### 8. Development Instructions

Before implementing:
1. Inspect my existing project structure.
2. Identify the existing framework and styling system.
3. Reuse the existing stack.
4. Do not unnecessarily modify unrelated components.

Use CSS 3D transforms, perspective, and preserve-3d where appropriate.

Use Three.js or React Three Fiber only if the existing project requires a genuinely 3D scene that cannot be achieved convincingly with CSS.

Ensure responsive behavior and optimize performance.

##### 9. Important Restrictions

- Do not insert a random profile photograph. Leave a clearly identifiable image placeholder.
- Do not invent additional skills.
- Do not add social media sections, contact information, project listings, or extra portfolio sections.
- Keep the design faithful to the supplied video.
- My name and technical skills must be easy to edit later.

##### Final Objective

I want the final output to look like the exact visual concept in the reference video: a cinematic black-and-purple environment, a realistic laptop displaying a minimalist white portfolio, oversized name typography, and a physical-looking hanging ID card that can be flipped to reveal my three technical skills.

Prioritize visual accuracy over adding features.

</details>

### 2. Remove the laptop and clarify the card

> remove the laptop design also the Portfolio text also remove the gaint SOFTWARE engineer portfolio text i also want you  to make the text after fliping the card more clear

### 3. Landscape and cursor interaction

> i want you to  completly ditch the background color of purple and black and place a landscape image in the background also make the Text Shivansh narayan more responsive to the cursor

### 4. Use the supplied landscape

> use this image as a backgroung
> 
> Attachment: codex-clipboard-ae35aadb-8231-4fac-b66f-bd3ee3683815.jpg

### 5. Refine the hanging card

> Refine the existing hanging profile ID card to complement the bright mountain landscape background. The current card and strap look oversized and disproportionate. Make the ID card smaller, more compact, elegant, and realistic, with balanced proportions, softly rounded corners, a subtle frosted-white surface, delicate shadows, and minimal lavender accents. Replace the thick, oversized strap with a thin, realistic charcoal or muted lavender fabric lanyard and a small metallic connector. Improve spacing and typography. Preserve the existing image placeholder exactly as a dedicated profile-photo area; do not remove or replace it. I will provide my own photograph separately. Keep the 3D flip animation, existing functionality, positioning logic, and responsiveness exactly intact. Do not redesign the surrounding scene or change the background. Only refine the card's visual appearance and proportions.

### 6. Add card artwork and photograph

> i have updated the background image now add this Background Image in the card also this image inside the card increase the size of the card as ell
> 
> Attachments: Create_minimal_identity_card_bac…_9c20bb74.png and WhatsApp Image 2026-12-19 at 12.42.43 PM.jpeg

### 7. Circular photograph

> Keep only the circular section of the profile Image

### 8. Script typography and shuffle

> The card after flipping looks very basic lets add a Text shuffle as well as change the font of the text to Script bold italic

### 9. Documentation

> Add a readme and git ignore file the readme should consists of all the prompt in it that i have give to you in a well structures way
