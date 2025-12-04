<template>
  <span
    :class="['metallurgy-icon', customClass]"
    :style="iconStyle"
    @click="handleClick"
  >
    <img
      v-if="iconPath"
      :src="iconPath"
      :alt="name"
      :style="imgStyle"
      @error="handleError"
    />
    <span v-else class="icon-placeholder">?</span>
  </span>
</template>

<script>
import iconsData from '../core/icons.json'

export default {
  name: 'MetallurgyIcon',
  props: {
    // 图标名称或key
    name: {
      type: String,
      required: true
    },
    // 图标分类
    category: {
      type: String,
      default: ''
    },
    // 图标大小
    size: {
      type: [String, Number],
      default: 64
    },
    // 自定义颜色（通过filter实现）
    color: {
      type: String,
      default: ''
    },
    // 自定义类名
    customClass: {
      type: String,
      default: ''
    },
    // 图标基础路径
    basePath: {
      type: String,
      default: '/metallurgy-icons'
    }
  },
  data() {
    return {
      iconPath: '',
      iconInfo: null,
      loadError: false
    }
  },
  computed: {
    iconStyle() {
      const size = typeof this.size === 'number' ? `${this.size}px` : this.size
      return {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        cursor: 'pointer'
      }
    },
    imgStyle() {
      const style = {
        width: '100%',
        height: '100%',
        objectFit: 'contain'
      }

      // 如果指定了颜色，使用filter来改变颜色
      if (this.color && !this.loadError) {
        style.filter = this.getColorFilter(this.color)
      }

      return style
    }
  },
  watch: {
    name: {
      immediate: true,
      handler() {
        this.loadIcon()
      }
    },
    category() {
      this.loadIcon()
    }
  },
  methods: {
    loadIcon() {
      this.loadError = false

      // 查找图标信息
      let foundIcon = null
      let foundCategory = this.category

      if (this.category) {
        // 如果指定了分类，只在该分类中查找
        const categoryIcons = iconsData[this.category] || []
        foundIcon = categoryIcons.find(icon =>
          icon.key === this.name || icon.name === this.name
        )
      } else {
        // 在所有分类中查找
        for (const [cat, icons] of Object.entries(iconsData)) {
          foundIcon = icons.find(icon =>
            icon.key === this.name || icon.name === this.name
          )
          if (foundIcon) {
            foundCategory = cat
            break
          }
        }
      }

      if (foundIcon) {
        this.iconInfo = foundIcon
        this.iconPath = `${this.basePath}/${foundCategory}/${foundIcon.key}.svg`
      } else {
        console.warn(`Icon "${this.name}" not found`)
        this.iconPath = ''
      }
    },
    handleError() {
      this.loadError = true
      this.$emit('error', this.name)
    },
    handleClick(event) {
      this.$emit('click', event, this.iconInfo)
    },
    // 将颜色转换为filter（简化版本）
    getColorFilter(color) {
      // 这是一个简化的实现，实际项目中可能需要更复杂的颜色转换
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
  }
}
</script>

<style scoped>
.metallurgy-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.metallurgy-icon:hover {
  transform: scale(1.1);
}

.icon-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: #f0f0f0;
  border-radius: 4px;
  color: #999;
  font-size: 24px;
}
</style>