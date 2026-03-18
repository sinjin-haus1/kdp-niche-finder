'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Alert,
  Stack,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import { useQuery, gql } from '@apollo/client';

const DISCOVER_NICHES = gql`
  query DiscoverNiches($seedTopic: String!) {
    discoverNiches(seedTopic: $seedTopic) {
      id
      name
      category
      description
      keywords
      competitionScore
      demandScore
      opportunityScore
      estimatedRevenue
      bookCount
      avgRating
      trend
    }
  }
`;

const GET_TOP_OPPORTUNITIES = gql`
  query TopOpportunities($limit: Int!) {
    topOpportunities(limit: $limit) {
      id
      name
      category
      competitionScore
      demandScore
      opportunityScore
      estimatedRevenue
      trend
    }
  }
`;

interface Niche {
  id: string;
  name: string;
  category: string;
  description?: string;
  keywords?: string[];
  competitionScore: number;
  demandScore: number;
  opportunityScore: number;
  estimatedRevenue?: number;
  bookCount?: number;
  avgRating?: number;
  trend?: 'rising' | 'stable' | 'declining';
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searched, setSearched] = useState(false);

  const { data: topData, loading: topLoading } = useQuery(GET_TOP_OPPORTUNITIES, {
    variables: { limit: 6 },
    skip: searched,
  });

  const { data: searchData, loading: searchLoading, refetch } = useQuery(DISCOVER_NICHES, {
    variables: { seedTopic: searchQuery },
    skip: !searchQuery,
  });

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      setSearched(true);
      await refetch({ seedTopic: searchQuery });
    }
  };

  const niches: Niche[] = searched 
    ? (searchData?.discoverNiches || [])
    : (topData?.topOpportunities || []);

  const getScoreColor = (score: number, type: 'competition' | 'demand') => {
    if (type === 'competition') {
      return score < 30 ? 'success' : score < 60 ? 'warning' : 'error';
    }
    return score > 70 ? 'success' : score > 40 ? 'warning' : 'error';
  };

  const getTrendColor = (trend?: string) => {
    switch (trend) {
      case 'rising': return 'success';
      case 'stable': return 'info';
      case 'declining': return 'error';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fa', pb: 8 }}>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 8,
          mb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
            KDP Niche Finder
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Discover profitable Amazon KDP niches with AI-powered analysis
          </Typography>
          
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              placeholder="Enter a topic (e.g., gardening, keto diet, pet training)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              sx={{
                bgcolor: 'white',
                borderRadius: 1,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 1,
                },
              }}
            />
            <Button
              variant="contained"
              size="large"
              onClick={handleSearch}
              startIcon={<SearchIcon />}
              sx={{ px: 4, py: 1.5, fontWeight: 'bold' }}
            >
              Find Niches
            </Button>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Alert severity="info" sx={{ mb: 4 }}>
          💡 <strong>Pro tip:</strong> Enter a broad category like "gardening" or "business" to discover related sub-niches with high opportunity scores.
        </Alert>

        {(topLoading || searchLoading) && <LinearProgress sx={{ mb: 4 }} />}

        <Typography variant="h5" gutterBottom sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          <AutoGraphIcon color="primary" />
          {searched ? 'Discovered Niches' : 'Top Opportunities'}
        </Typography>

        <Grid container spacing={3}>
          {niches.map((niche) => (
            <Grid item xs={12} md={6} key={niche.id}>
              <Card 
                elevation={2}
                sx={{ 
                  height: '100%',
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'translateY(-4px)' }
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Typography variant="h6" component="h3" fontWeight="bold">
                      {niche.name}
                    </Typography>
                    {niche.trend && (
                      <Chip 
                        icon={<TrendingUpIcon />} 
                        label={niche.trend} 
                        color={getTrendColor(niche.trend) as any}
                        size="small"
                      />
                    )}
                  </Box>

                  <Chip label={niche.category} size="small" sx={{ mb: 2 }} />

                  {niche.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {niche.description}
                    </Typography>
                  )}

                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">
                        Competition
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={niche.competitionScore}
                        color={getScoreColor(niche.competitionScore, 'competition') as any}
                        sx={{ height: 8, borderRadius: 4, mb: 0.5 }}
                      />
                      <Typography variant="body2" fontWeight="bold">
                        {niche.competitionScore}/100
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">
                        Demand
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={niche.demandScore}
                        color={getScoreColor(niche.demandScore, 'demand') as any}
                        sx={{ height: 8, borderRadius: 4, mb: 0.5 }}
                      />
                      <Typography variant="body2" fontWeight="bold">
                        {niche.demandScore}/100
                      </Typography>
                    </Grid>
                  </Grid>

                  <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Opportunity Score
                      </Typography>
                      <Typography variant="h5" fontWeight="bold" color="primary">
                        {niche.opportunityScore}
                      </Typography>
                    </Box>
                    {niche.estimatedRevenue && (
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="caption" color="text.secondary">
                          Est. Monthly Revenue
                        </Typography>
                        <Typography variant="h6" fontWeight="bold" color="success.main">
                          ${niche.estimatedRevenue}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {niche.keywords && niche.keywords.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      {niche.keywords.slice(0, 4).map((kw, i) => (
                        <Chip key={i} label={kw} size="small" variant="outlined" sx={{ mr: 0.5, mb: 0.5 }} />
                      ))}
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {niches.length === 0 && !topLoading && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              Enter a topic above to discover profitable KDP niches
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}
