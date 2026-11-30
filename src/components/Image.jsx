import { Component } from 'react'
import './Image.css'

class Image extends Component {
  render() {
    return <img className="img-component" src={this.props.immagine} alt={this.props.alternativa} />
  }
}

export default Image