import React from 'react'
import PropTypes from 'prop-types'
import {makeStyles} from '@material-ui/core/styles'
import Paper from '@material-ui/core/Paper'
import Typography from '@material-ui/core/Typography'
import IconButton from '@material-ui/core/IconButton'
import {Link} from 'react-router-dom'
import ViewIcon from '@material-ui/icons/Visibility'
import Icon from '@material-ui/core/Icon'
import Divider from '@material-ui/core/Divider'
import Card from '@material-ui/core/Card'
import CardContent from '@material-ui/core/CardContent'
import CardMedia from '@material-ui/core/CardMedia'
import AddToCart from './../cart/AddToCart'

const useStyles = makeStyles(theme => ({
  root: theme.mixins.gutters({
    padding: theme.spacing(2),
    paddingBottom: 24,
    backgroundColor: '#f8fafc'
  }),
  title: {
    margin: `${theme.spacing(4)}px 0 ${theme.spacing(2)}px`,
    color: theme.palette.openTitle,
    fontSize: '1.2em',
    fontWeight: 700
  },
  viewButton: {
    verticalAlign: 'middle'
  },
  card: {
    width: '100%',
    display: 'flex',
    margin: `${theme.spacing(1)}px 0`,
    borderRadius: theme.spacing(2),
    overflow: 'hidden',
    boxShadow: '0 18px 45px rgba(15, 23, 42, 0.08)',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: '0 24px 50px rgba(15, 23, 42, 0.14)'
    }
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  content: {
    flex: '1 0 auto',
    padding: '18px 16px 16px'
  },
  cover: {
    width: '35%',
    minWidth: 150,
    height: 160,
    margin: theme.spacing(1.5),
    borderRadius: theme.spacing(1.5),
    objectFit: 'cover'
  },
  controls: {
    marginTop: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  date: {
    color: 'rgba(15, 23, 42, 0.55)'
  },
  icon: {
    verticalAlign: 'sub'
  },
  iconButton: {
    width: '32px',
    height: '32px'
  },
  productTitle: {
    fontSize: '1.2em',
    marginBottom: '6px',
    fontWeight: 700
  },
  subheading: {
    color: 'rgba(88, 114, 128, 0.75)',
    marginBottom: theme.spacing(0.5)
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1)
  },
  price: {
    display: 'inline-block',
    lineHeight: '1.5',
    paddingLeft: '8px',
    color: theme.palette.text.secondary,
    fontWeight: 700
  }
}))

export default function Suggestions (props) {
  const classes = useStyles()
    return (<div>
      <Paper className={classes.root} elevation={4}>
        <Typography type="title" className={classes.title}>
          {props.title}
        </Typography>
        {props.products.map((item, i) => {
            return <span key={i}>
              <Card className={classes.card}>
                <CardMedia
                  className={classes.cover}
                  image={item.image || '/api/product/image/'+item._id}
                  title={item.name}
                />
                <div className={classes.details}>
                  <CardContent className={classes.content}>
                    {item.image ? (
                      <Typography variant="h3" component="h3" className={classes.productTitle} color="primary">{item.name}</Typography>
                    ) : (
                      <Link to={'/product/'+item._id}><Typography variant="h3" component="h3" className={classes.productTitle} color="primary">{item.name}</Typography></Link>
                    )}
                    <Typography type="subheading" className={classes.subheading}>
                      <Icon className={classes.icon}>shopping_basket</Icon> {(item.shop && item.shop.name) || item.shopName || 'Unknown'}
                    </Typography>
                    <Typography component="p" className={classes.date}>
                        Added on {(new Date(item.created)).toDateString()}
                    </Typography>
                  </CardContent>
                  <div className={classes.controls}>
                    <Typography type="subheading" component="h3" className={classes.price} color="primary">₹ {item.price}</Typography>
                      <span className={classes.actions}>
                        {item.image ? (
                          <IconButton color="secondary" dense="dense" disabled>
                            <ViewIcon className={classes.iconButton}/>
                          </IconButton>
                        ) : (
                          <Link to={'/product/'+item._id}>
                            <IconButton color="secondary" dense="dense">
                              <ViewIcon className={classes.iconButton}/>
                            </IconButton>
                          </Link>
                        )}
                        <AddToCart item={item}/>
                      </span>
                    </div>
                  </div>
                </Card>
                <Divider/>
              </span>
            })
          }
      </Paper>
    </div>)
}

Suggestions.propTypes = {
  products: PropTypes.array.isRequired,
  title: PropTypes.string.isRequired
}
