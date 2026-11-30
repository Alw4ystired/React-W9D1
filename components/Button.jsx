import { Component } from 'react'
import './components/Button.css'

class Button extends Component {
  render() {
    return (
      <div>
        <button className="btn-component">{this.props.children}</button>
      </div>
    )
  }
}

export default Button