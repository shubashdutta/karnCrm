const COLOR_ATTRIBUTE_NAMES = ["color", "colour"]

/**
 * Matches "color"/"colour" in any casing (Color, COLOR, Colour, COLOUR, ...)
 * so the form can swap the plain text option inputs for a color picker.
 */
export const isColorAttribute = (name?: string | null) => {
  if (!name) return false
  return COLOR_ATTRIBUTE_NAMES.includes(name.trim().toLowerCase())
}
