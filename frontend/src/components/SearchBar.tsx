import SearchIcon from '@mui/icons-material/Search'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import InputBase from '@mui/material/InputBase'
import type { SubmitEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useLanguage } from '../i18n/language-context'

export const SearchBar = () => {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const query = useSearchParams()[0].get('q') ?? ''

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = String(new FormData(event.currentTarget).get('q')).trim()
    if (text) navigate(`/search?${new URLSearchParams({ q: text })}`)
  }

  return (
    <Box
      component="form"
      role="search"
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        height: 46,
        border: 1,
        borderColor: 'primary.main',
        borderRadius: 1,
        overflow: 'hidden',
        '&:focus-within': { boxShadow: 2 },
      }}
    >
      <InputBase
        key={query} // shows the new text when the address changes
        name="q"
        type="search"
        defaultValue={query}
        placeholder={t('searchHint')}
        inputProps={{ 'aria-label': t('search') }}
        sx={{ flex: 1, px: 2, '& input::placeholder': { opacity: 0.7 } }}
      />
      <ButtonBase
        type="submit"
        aria-label={t('search')}
        sx={{
          width: 52,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          '&:hover, &:focus-visible': { bgcolor: 'primary.dark' },
        }}
      >
        <SearchIcon />
      </ButtonBase>
    </Box>
  )
}
