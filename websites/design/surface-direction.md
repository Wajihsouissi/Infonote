# Chnk it — surface refinement

The existing charcoal, coral, Outfit typography and product illustrations remain
the identity. The refinement addresses a uniform dotted backdrop, tightly packed
feature cards, and a heavy floating shadow in Paper mode.

Palette references: charcoal base #090909, frame #191919, material #151617,
coral #ff5040, soft silver #c4c4cc and warm topic #c8b9a4. Implementation consumes
native semantic tokens so Paper retains its own palette and system preference.

Outfit 500 gives the opening headline a quieter voice; existing 600 section
headings preserve hierarchy. The centered hero, page sequence and authored
illustrations stay in place. Peripheral drawing dots and two fine canvas rails
frame the content; broad neutral light distinguishes the product from the page.

    quiet navigation
    centered thought + action
    softly edged product canvas
    existing story and illustrations
    separated feature surfaces

Review against the brief: colored glow clouds, grain filters, animated background
effects and glass panels would compete with the product's existing material art.
Use static neutral illumination, sparse canvas geometry and controlled contact
shadows instead. The only stronger accent edge identifies the free plan.

`src/site-finishes.css` owns these website-only changes. It follows typography
and theme imports, leaves protected illustration/provider paints untouched and
adds no scripts, image downloads or animation loops. Native buttons, interactions,
theme preference and reduced-motion behavior remain in use.
