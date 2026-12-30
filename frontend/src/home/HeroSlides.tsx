import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { Link } from 'react-router'
import { useLanguage } from '../i18n/language-context'
import { SLIDES } from './dummy-data'
import { cutOut, onPicture, roundCorners } from './styles'

/** The large offer. The dots below the button switch to another one. */
export const HeroSlides = () => {
  const { t, language } = useLanguage()
  const [current, setCurrent] = useState(0)
  const { title, text, button, to, images, color } = SLIDES[current]

  return (
    <Box
      component="section"
      aria-label={t('offers')}
      sx={{
        ...roundCorners,
        display: 'grid',
        gridTemplateColumns: { sm: '45fr 55fr' },
        minHeight: { sm: 380, lg: 440 },
        isolation: 'isolate',
        bgcolor: color,
        transition: 'background-color 300ms',
        color: onPicture.text,
      }}
    >
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          alignSelf: 'center',
          p: { xs: 3, md: 5 },
          // The title may run over the empty part of the picture.
          mr: { sm: -6 },
        }}
      >
        <Typography
          variant="h1"
          aria-live="polite"
          sx={{
            maxWidth: '9.5em',
            fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
            letterSpacing: '-0.02em',
          }}
        >
          {title[language]}
        </Typography>
        <Typography sx={{ maxWidth: '19em', mt: 1.5, color: onPicture.muted }}>
          {text[language]}
        </Typography>
        <Button
          component={Link}
          to={to}
          variant="contained"
          size="large"
          sx={{ mt: 3, px: 3.5, minHeight: 48, borderRadius: '8px' }}
        >
          {button[language]}
        </Button>
        <Box sx={{ display: 'flex', ml: -1, mt: 3 }}>
          {SLIDES.map((slide, index) => (
            <ButtonBase
              key={slide.to}
              aria-label={`${t('showOffer')} ${index + 1}`}
              aria-current={index === current}
              onClick={() => setCurrent(index)}
              sx={{
                p: 1,
                borderRadius: 1,
                '&:focus-visible': { outline: '2px solid' },
                '&::before': {
                  content: '""',
                  width: index === current ? 26 : 8,
                  height: 8,
                  borderRadius: 4,
                  bgcolor: index === current ? 'primary.main' : '#b4b7bd',
                  transition: 'width 200ms',
                },
              }}
            />
          ))}
        </Box>
      </Box>
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          // People are cut off at the bottom of their pictures, so they stand on the edge.
          alignItems: images.length === 1 ? 'center' : 'flex-end',
          justifyContent: 'flex-end',
          minWidth: 0,
          // A light circle behind the pictures.
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '88%',
            aspectRatio: '1',
            borderRadius: '50%',
            bgcolor: 'rgb(255 255 255 / 0.5)',
            transform: 'translate(-50%, -50%)',
          },
          '@keyframes slideIn': {
            from: { opacity: 0, transform: 'translateX(24px)' },
          },
          '& img': {
            ...cutOut,
            position: 'relative',
            animation: 'slideIn 400ms ease-out',
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
            flex: '1 1 0',
            minWidth: 0,
            maxWidth: images.length === 1 ? 480 : 280,
            height: 'auto',
          },
        }}
      >
        {images.map((src) => (
          <img key={src} src={src} alt="" />
        ))}
      </Box>
    </Box>
  )
}
