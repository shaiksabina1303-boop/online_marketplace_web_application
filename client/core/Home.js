import React, {useState, useEffect} from 'react'
import { makeStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'
import Suggestions from './../product/Suggestions'
import {listCategories} from './../product/api-product.js'
import Box from '@material-ui/core/Box'
import Container from '@material-ui/core/Container'
import Typography from '@material-ui/core/Typography'
import Button from '@material-ui/core/Button'
import {Link} from 'react-router-dom'
import Paper from '@material-ui/core/Paper'
import AddFeaturedProduct from './AddFeaturedProduct'
import {create as createFeaturedProduct, list as listFeaturedProducts} from './api-featuredProduct'
import auth from './../auth/auth-helper'
import heroImage from './../assets/images/unicornbike.jpg'

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    background: 'radial-gradient(circle at top right, rgba(251, 191, 36, 0.14), transparent 25%), linear-gradient(180deg, #f7f9fc 0%, #eef3f8 100%)',
    minHeight: 'calc(100vh - 64px)',
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4)
  },
  heroSection: {
    display: 'grid',
    gridTemplateColumns: '1.35fr 1fr',
    gap: theme.spacing(4),
    alignItems: 'center',
    background: `linear-gradient(150deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
    color: 'white',
    padding: theme.spacing(6),
    borderRadius: theme.spacing(2),
    marginBottom: theme.spacing(4),
    boxShadow: '0 24px 60px rgba(0, 0, 0, 0.18)',
    overflow: 'hidden',
    [theme.breakpoints.down('sm')]: {
      gridTemplateColumns: '1fr',
      textAlign: 'center'
    }
  },
  heroContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(3)
  },
  heroTitle: {
    fontSize: '3rem',
    fontWeight: 800,
    letterSpacing: '0.04em',
    marginBottom: theme.spacing(1),
    [theme.breakpoints.down('sm')]: {
      fontSize: '2.2rem'
    }
  },
  heroSubtitle: {
    fontSize: '1.15rem',
    lineHeight: 1.8,
    opacity: 0.92
  },
  heroDescription: {
    fontSize: '1rem',
    maxWidth: '560px',
    color: 'rgba(255,255,255,0.88)',
    marginBottom: theme.spacing(1)
  },
  heroCTA: {
    display: 'flex',
    gap: theme.spacing(2),
    justifyContent: 'flex-start',
    flexWrap: 'wrap',
    [theme.breakpoints.down('sm')]: {
      justifyContent: 'center'
    }
  },
  ctaButton: {
    padding: theme.spacing(1.5, 3),
    fontSize: '1rem',
    fontWeight: 600,
    textTransform: 'capitalize',
    borderRadius: theme.spacing(1)
  },
  primaryCTA: {
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.secondary.contrastText,
    '&:hover': {
      backgroundColor: theme.palette.secondary.dark,
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)'
    }
  },
  secondaryCTA: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    color: 'white',
    border: '2px solid rgba(255, 255, 255, 0.35)',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.22)'
    }
  },
  heroMedia: {
    position: 'relative',
    borderRadius: theme.spacing(2),
    minHeight: 420,
    overflow: 'hidden',
    [theme.breakpoints.down('sm')]: {
      minHeight: 320
    }
  },
  heroBackgroundVideo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block'
  },
  heroMediaMask: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.12) 0%, rgba(15, 23, 42, 0.72) 100%)'
  },
  heroProductCards: {
    position: 'absolute',
    bottom: theme.spacing(3),
    left: theme.spacing(3),
    right: theme.spacing(3),
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: theme.spacing(1),
    [theme.breakpoints.down('sm')]: {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))'
    }
  },
  heroProductCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: theme.spacing(1),
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: theme.spacing(1.5),
    boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
    backdropFilter: 'blur(6px)'
  },
  heroProductImage: {
    width: '100%',
    height: 80,
    objectFit: 'cover',
    borderRadius: theme.spacing(1),
    marginBottom: theme.spacing(1)
  },
  heroProductName: {
    fontSize: '0.95rem',
    fontWeight: 700,
    color: theme.palette.primary.dark,
    textAlign: 'center'
  },
  contentSection: {
    marginBottom: theme.spacing(4)
  },
  sectionTitle: {
    fontSize: '1.8rem',
    fontWeight: 700,
    marginBottom: theme.spacing(3),
    color: theme.palette.primary.dark,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1)
  },
  searchContainer: {
    backgroundColor: 'white',
    padding: theme.spacing(3),
    borderRadius: theme.spacing(2),
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    marginBottom: theme.spacing(3)
  },
  categoriesContainer: {
    backgroundColor: 'white',
    padding: theme.spacing(3),
    borderRadius: theme.spacing(2),
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
  },
  suggestionsContainer: {
    backgroundColor: 'white',
    padding: theme.spacing(3),
    borderRadius: theme.spacing(2),
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
  },
  addProductContainer: {
    backgroundColor: 'white',
    padding: theme.spacing(2),
    borderRadius: theme.spacing(2),
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    marginBottom: theme.spacing(3),
    textAlign: 'center'
  },
  container: {
    maxWidth: '1200px',
    width: '100%'
  }
}))


const fallbackProducts = [
  {
    _id: 'demo1',
    name: 'Vintage Leather Bag',
    shop: { name: 'Urban Crafts' },
    created: new Date().toISOString(),
    price: 2499,
    image: 'https://img.freepik.com/premium-photo/rustic-leather-messenger-bag-with-long-shoulder-strap-bag-is-made-genuine-leather-has-vintage-worn-look_14117-264511.jpg'
  },
  {
    _id: 'demo2',
    name: 'Handmade Ceramic Mug',
    shop: { name: 'Studio Clay' },
    created: new Date().toISOString(),
    price: 799,
    image: 'https://i.pinimg.com/originals/cc/42/ed/cc42edf8227b7843f37d825a8b4c80dc.jpg'
  },
  {
    _id: 'demo3',
    name: 'Wireless Headphones',
    shop: { name: 'SoundWave' },
    created: new Date().toISOString(),
    price: 3499,
    image: 'https://static.independent.co.uk/2024/10/30/12/Wireless-headphones.jpg'
  },
  {
    _id: 'demo4',
    name: 'Minimal Desk Lamp',
    shop: { name: 'BrightSpace' },
    created: new Date().toISOString(),
    price: 1599,
    image: 'https://www.feelgift.com/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/m/i/minimalist-pure-copper-led-desk-lamp-with-adjustable-angle.jpg'
  },
  {
    _id: 'demo5',
    name: 'Eco-Friendly Notebook',
    shop: { name: 'GreenPages' },
    created: new Date().toISOString(),
    price: 299,
    image: 'https://5.imimg.com/data5/SELLER/Default/2025/2/491120497/MQ/KX/RA/32516398/spiral-notebook-1000x1000.jpeg'
  },
  {
    _id: 'demo6',
    name: 'Classic Sunglasses',
    shop: { name: 'SunStyle' },
    created: new Date().toISOString(),
    price: 1299,
    image: 'https://xaina.com/wp-content/uploads/2023/02/classic-sunglasses-men-woman-5-scaled.jpg'
  }
]

export default function Home(){
  const classes = useStyles()
  const [categories, setCategories] = useState([])
  const [featuredProducts, setFeaturedProducts] = useState([])
  
  const handleAddFeaturedProduct = (newProduct) => {
    const jwt = auth.isAuthenticated()
    if (!jwt) {
      alert('Please sign in to add featured products')
      return
    }

    createFeaturedProduct(newProduct, jwt).then((data) => {
      if (data && !data.error) {
        const transformedProduct = {
          _id: data._id,
          name: data.name,
          shop: { name: data.shopName },
          created: data.created,
          price: data.price,
          image: data.imageUrl || data.image
        }
        setFeaturedProducts(prev => [transformedProduct, ...prev])
      } else {
        console.log(data.error)
        alert('Failed to add featured product')
      }
    }).catch((err) => {
      console.log(err)
      alert('Failed to add featured product')
    })
  }
  
  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal
    listFeaturedProducts(signal).then((data) => {
      if (data && data.error) {
        console.log(data.error)
        setFeaturedProducts(fallbackProducts)
      } else if (Array.isArray(data) && data.length > 0) {
        setFeaturedProducts(data)
      } else {
        setFeaturedProducts(fallbackProducts)
      }
    }).catch((err) => {
      console.log(err)
      setFeaturedProducts(fallbackProducts)
    })
    return function cleanup(){
      abortController.abort()
    }
  }, [])

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal
    listCategories(signal).then((data) => {
      if (data.error) {
        console.log(data.error)
      } else {
        setCategories(data)
      }
    })
    return function cleanup(){
      abortController.abort()
    }
  }, [])

    return (
      <div className={classes.root}>
        <Container className={classes.container}>
          {/* Hero Section */}
          <Paper className={classes.heroSection} elevation={0}>
            <Box className={classes.heroContent}>
              <Typography className={classes.heroTitle}>
                Welcome to Bid Basket
              </Typography>
              <Typography className={classes.heroSubtitle}>
                Buy Smart. Bid Smarter.
              </Typography>
              <Typography className={classes.heroDescription}>
                A curated shopping experience for modern buyers, sellers, and auction lovers. Find inspiring products, launch your shop, and connect with a vibrant marketplace.
              </Typography>
              
              <Box className={classes.heroCTA}>
                <Link to="/shops/all" style={{ textDecoration: 'none' }}>
                  <Button 
                    variant="contained" 
                    className={`${classes.ctaButton} ${classes.primaryCTA}`}
                  >
                    🛍️ Start Shopping
                  </Button>
                </Link>
                <Link to="/auctions/all" style={{ textDecoration: 'none' }}>
                  <Button 
                    variant="outlined" 
                    className={`${classes.ctaButton} ${classes.secondaryCTA}`}
                  >
                    🏆 Browse Auctions
                  </Button>
                </Link>
              </Box>
            </Box>
            <Box className={classes.heroMedia}>
              <video
                className={classes.heroBackgroundVideo}
                autoPlay
                muted
                loop
                playsInline
                poster={heroImage}
              >
                <source src="https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className={classes.heroMediaMask} />
              <Box className={classes.heroProductCards}>
                {fallbackProducts.slice(0, 3).map((product, index) => (
                  <Box key={product._id} className={classes.heroProductCard}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className={classes.heroProductImage}
                    />
                    <Typography className={classes.heroProductName}>
                      {product.name}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Paper>

          {/* Main Content */}
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Box className={classes.contentSection}>
                <Typography className={classes.sectionTitle}>
                  🛍️ Featured Products
                </Typography>
                <Paper className={classes.addProductContainer} elevation={0}>
                  <AddFeaturedProduct onAddProduct={handleAddFeaturedProduct} />
                </Paper>
                <Paper className={classes.suggestionsContainer} elevation={0}>
                  <Suggestions products={featuredProducts} title="Featured Products"/>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </div>
    )
}


