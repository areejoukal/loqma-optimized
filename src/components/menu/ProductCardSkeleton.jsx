// src/components/menu/ProductCardSkeleton.jsx
import { Box, Card, CardContent, Skeleton } from '@mui/material';

export default function ProductCardSkeleton() {
  return (
    <Card sx={{ height: '100%' }} aria-hidden="true">
      <Box sx={{ p: 1.5, pb: 0 }}>
        <Skeleton
          variant="rectangular"
          sx={{ aspectRatio: '4 / 3.15', width: '100%', height: 'auto', borderRadius: '999px 999px 20px 20px' }}
        />
      </Box>
      <CardContent>
        <Skeleton variant="text" width="60%" height={30} />
        <Skeleton variant="text" width="92%" />
        <Skeleton variant="text" width="72%" />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2.5 }}>
          <Skeleton variant="text" width="28%" height={34} />
          <Skeleton variant="rounded" width={116} height={48} sx={{ borderRadius: '999px' }} />
        </Box>
      </CardContent>
    </Card>
  );
}
