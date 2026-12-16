/**
 * Comments component
 *
 */

import * as React from "react"

const Comments = () => {

  return (
    <section
      ref={elem => {
        if (!elem) {
          return
        }
        const scriptElem = document.createElement('script')
        scriptElem.src = 'https://utteranc.es/client.js'
        scriptElem.async = true
        scriptElem.setAttribute('repo', 'agb94/agb94.github.io')
        scriptElem.setAttribute('issue-term', 'pathname')
        scriptElem.setAttribute('theme', 'github-light')
        scriptElem.setAttribute('label', 'blog-comment')
        scriptElem.crossOrigin = 'anonymous'
        elem.replaceChildren(scriptElem)
      }}
    />
  )
}

export default Comments