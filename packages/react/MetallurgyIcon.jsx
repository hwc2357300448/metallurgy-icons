import React, { useState, useEffect, useMemo } from 'react'
import PropTypes from 'prop-types'
import iconsData from '../core/icons.json'

const MetallurgyIcon = ({
  name,
  category = '',
  size = 64,
  color = '',
  className = '',
  basePath = '/metallurgy-icons',
  onClick,
  onError,
  style = {}
}) => {
  const [iconPath, setIconPath] = useState('')
  const [iconInfo, setIconInfo] = useState(null)
  const [loadError, setLoadError] = useState(false)

  // 查找图标
  const findIcon = useMemo(() => {
    let foundIcon = null
    let foundCategory = category

    if (category) {
      // 如果指定了分类，只在该分类中查找
      const categoryIcons = iconsData[category] || []
      foundIcon = categoryIcons.find(icon =>
        icon.key === name || icon.name === name
      )
    } else {
      // 在所有分类中查找
      for (const [cat, icons] of Object.entries(iconsData)) {
        foundIcon = icons.find(icon =>
          icon.key === name || icon.name === name
        )
        if (foundIcon) {
          foundCategory = cat
          break
        }
      }
    }

    return { icon: foundIcon, category: foundCategory }
  }, [name, category])

  useEffect(() => {
    setLoadError(false)

    if (findIcon.icon) {
      setIconInfo(findIcon.icon)
      setIconPath(`${basePath}/${findIcon.category}/${findIcon.icon.key}.svg`)
    } else {
      console.warn(`Icon "${name}" not found`)
      setIconPath('')
    }
  }, [name, category, basePath, findIcon])

  // 颜色过滤器映射
  const getColorFilter = (color) => {
    const colorMap = {
      red: 'invert(27%) sepia(51%) saturate(2878%) hue-rotate(346deg) brightness(104%) contrast(97%)',
      blue: 'invert(48%) sepia(79%) saturate(2476%) hue-rotate(186deg) brightness(118%) contrast(119%)',
      green: 'invert(64%) sepia(98%) saturate(459%) hue-rotate(84deg) brightness(119%) contrast(119%)',
      orange: 'invert(58%) sepia(98%) saturate(1000%) hue-rotate(360deg) brightness(102%) contrast(104%)',
      gray: 'grayscale(100%)',
      black: 'brightness(0)',
      white: 'brightness(0) invert(1)'
    }

    return colorMap[color.toLowerCase()] || ''
  }

  const handleError = () => {
    setLoadError(true)
    if (onError) {
      onError(name)
    }
  }

  const handleClick = (event) => {
    if (onClick) {
      onClick(event, iconInfo)
    }
  }

  const sizeValue = typeof size === 'number' ? `${size}px` : size

  const containerStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: sizeValue,
    height: sizeValue,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    ...style
  }

  const imgStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    ...(color && !loadError ? { filter: getColorFilter(color) } : {})
  }

  const placeholderStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    background: '#f0f0f0',
    borderRadius: '4px',
    color: '#999',
    fontSize: '24px'
  }

  return (
    <span
      className={`metallurgy-icon ${className}`}
      style={containerStyle}
      onClick={handleClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.1)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)'
      }}
    >
      {iconPath ? (
        <img
          src={iconPath}
          alt={name}
          style={imgStyle}
          onError={handleError}
        />
      ) : (
        <span style={placeholderStyle}>?</span>
      )}
    </span>
  )
}

MetallurgyIcon.propTypes = {
  name: PropTypes.string.isRequired,
  category: PropTypes.string,
  size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  color: PropTypes.string,
  className: PropTypes.string,
  basePath: PropTypes.string,
  onClick: PropTypes.func,
  onError: PropTypes.func,
  style: PropTypes.object
}

export default MetallurgyIcon
