/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.org/docs/use-static-query/
 */

import React from "react"
import PropTypes from "prop-types"
import { useStaticQuery, graphql } from "gatsby"

import { HourFormatProvider } from "./hourFormat"
import Header from "./layout/header"
import TitleLinks from "./layout/titleLinks"
import Footer from "./layout/footer"
import "./layout.css"
import css from './layout.module.css'

const Layout = ({ children, showHourFormat = true }) => {
  const data = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `)

  return (
    <>
      <Header siteTitle={data.site.siteMetadata.title} />
      <TitleLinks />
      <div className={css.layout}>
        <main>
          {showHourFormat ? (
            <HourFormatProvider className={css.hourFormat}>{children}</HourFormatProvider>
          ) : children}
        </main>
      </div>
      <Footer />
    </>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  showHourFormat: PropTypes.bool,
}

export default Layout
