import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToSection, scrollToTop } from '../lib/scroll'

export function useSectionNavigation() {
  const navigate = useNavigate()
  const location = useLocation()

  const goToSection = useCallback(
    (id: string) => {
      if (location.pathname === '/') {
        scrollToSection(id)
      } else {
        navigate(`/#${id}`)
      }
    },
    [location.pathname, navigate],
  )

  const goHome = useCallback(() => {
    if (location.pathname === '/') {
      scrollToTop()
    } else {
      navigate('/')
    }
  }, [location.pathname, navigate])

  return { goToSection, goHome }
}
