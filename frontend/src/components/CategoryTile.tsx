import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { Link } from 'react-router'

interface CategoryTileProps {
  label: string
  path: string
  imageUrl: string | null
}

export const CategoryTile = ({ label, path, imageUrl }: CategoryTileProps) => (
  <Button
    component={Link}
    to={path}
    variant="outlined"
    sx={{
      flexDirection: 'column',
      gap: 1,
      minHeight: 88,
      borderColor: 'divider',
      color: 'text.primary',
      fontSize: '1.05rem',
      textAlign: 'center',
      overflowWrap: 'anywhere',
      '&:hover': { borderColor: 'primary.main' },
    }}
  >
    {imageUrl && (
      <Box
        component="img"
        src={imageUrl}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        sx={{
          width: '100%',
          aspectRatio: '1',
          objectFit: 'cover',
          borderRadius: 1,
        }}
      />
    )}
    {label}
  </Button>
)
