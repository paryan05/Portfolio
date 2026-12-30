/**
 * Shared roving-keyboard handler for ARIA role="tablist" controls.
 * Supports ArrowLeft / ArrowRight / ArrowUp / ArrowDown / Home / End
 * and moves focus directly onto the newly selected tab button.
 */
export function handleTabKeyDown(event, list, currentIndex, onSelect) {
  let nextIndex = -1
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    nextIndex = (currentIndex + 1) % list.length
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    nextIndex = (currentIndex - 1 + list.length) % list.length
  } else if (event.key === 'Home') {
    nextIndex = 0
  } else if (event.key === 'End') {
    nextIndex = list.length - 1
  } else {
    return
  }

  event.preventDefault()
  onSelect(list[nextIndex], nextIndex)

  const tablist = event.currentTarget.closest('[role="tablist"]')
  const tabs = tablist?.querySelectorAll('[role="tab"]')
  tabs?.[nextIndex]?.focus()
}
