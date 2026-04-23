import { createApp, h } from 'vue'
import Message from './Message.vue'
import type { MessageOptions } from './types'

// 消息队列
let messageQueue: any[] = []
let offset = 20

const createMessage = (options: MessageOptions | string) => {
  const params = typeof options === 'string' ? { message: options } : options
  
  const container = document.createElement('div')
  
  const close = () => {
    // 从队列中移除
    const index = messageQueue.indexOf(instance)
    if (index > -1) {
      messageQueue.splice(index, 1)
    }
    
    // 关闭动画
    instance.exposed.close()
    
    // 动画结束后移除DOM
    setTimeout(() => {
      app.unmount()
      container.remove()
      
      // 重新计算位置
      messageQueue.forEach((item, i) => {
        item.style.top = `${offset + i * 60}px`
      })
    }, 300)
  }
  
  const app = createApp({
    render() {
      return h(Message, {
        ...params,
        onClose: close
      })
    }
  })
  
  app.mount(container)
  document.body.appendChild(container)
  
  const instance = container.firstChild as any
  messageQueue.push(instance)
  
  // 设置位置
  instance.style.top = `${offset + (messageQueue.length - 1) * 60}px`
  
  return {
    close
  }
}

const MessageService = {
  success(options: MessageOptions | string) {
    return createMessage(typeof options === 'string' ? { message: options, type: 'success' } : { ...options, type: 'success' })
  },
  warning(options: MessageOptions | string) {
    return createMessage(typeof options === 'string' ? { message: options, type: 'warning' } : { ...options, type: 'warning' })
  },
  info(options: MessageOptions | string) {
    return createMessage(typeof options === 'string' ? { message: options, type: 'info' } : { ...options, type: 'info' })
  },
  error(options: MessageOptions | string) {
    return createMessage(typeof options === 'string' ? { message: options, type: 'error' } : { ...options, type: 'error' })
  },
  closeAll() {
    messageQueue.forEach(instance => {
      instance.exposed.close()
    })
    messageQueue = []
  }
}

export default MessageService