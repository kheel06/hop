import { useEffect, useState } from "react"

export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "")

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the most visible entry that's intersecting.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0]
        if (visible?.target?.id) setActiveId(visible.target.id)
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.65],
        // Account for sticky header so sections activate as they approach the top.
        rootMargin: "-20% 0px -65% 0px",
      }
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [sectionIds.join("|")])

  return activeId
}


