<script setup lang="ts">
  import Button from './components/Button/Button.vue'
import Alert from './components/Alert/Alert.vue'
import CodeBlock from './components/CodeBlock/CodeBlock.vue'
import SourceCodeButton from './components/SourceCodeButton/SourceCodeButton.vue'
import MessageService from './components/Message/message'
import Collapse from './components/Collapse/Collapse.vue'
import CollapseItem from './components/Collapse/CollapseItem.vue'
import Dropdown from './components/Dropdown/Dropdown.vue'
import DropdownItem from './components/Dropdown/DropdownItem.vue'
import Input from './components/Input/Input.vue'
import { ref } from 'vue'
  
  // 导航状态
  const activeMainNav = ref('button') // button, alert, message, collapse 或 dropdown
  const activeSubNav = ref('basic') // 子导航：basic, native, api 或 basic, close, api 或 basic, config, api 或 basic, accordion, api 或 basic, trigger, api
  const showCode = ref(false)
  
  // Input组件的绑定值
  const inputValue = ref('')
  
  // 切换主导航
  const switchMainNav = (nav: string) => {
    activeMainNav.value = nav
    // 切换主导航时重置子导航
    if (nav === 'button') {
      activeSubNav.value = 'basic'
    } else if (nav === 'alert') {
      activeSubNav.value = 'basic'
    } else if (nav === 'message') {
      activeSubNav.value = 'basic'
    } else if (nav === 'collapse') {
      activeSubNav.value = 'basic'
    } else if (nav === 'dropdown') {
      activeSubNav.value = 'basic'
    } else {
      activeSubNav.value = 'basic'
    }
  }
  
  // 切换子导航
  const switchSubNav = (nav: string) => {
    activeSubNav.value = nav
  }
  
  // 切换代码显示
  const toggleCode = () => {
    showCode.value = !showCode.value
  }
  
  // Alert 关闭事件
  const handleAlertClose = () => {
    console.log('Alert closed')
  }
  
  // Message 相关方法
  const showSuccessMessage = () => {
    MessageService.success('这是一条成功消息')
  }
  
  const showWarningMessage = () => {
    MessageService.warning('这是一条警告消息')
  }
  
  const showErrorMessage = () => {
    MessageService.error('这是一条错误消息')
  }
  
  const showInfoMessage = () => {
    MessageService.info('这是一条信息消息')
  }
  
  const showCustomMessage = () => {
    MessageService.success({
      message: '这是一条自定义消息',
      duration: 5000,
      showClose: true
    })
  }
  
  const closeAllMessages = () => {
    MessageService.closeAll()
  }
  
  // Collapse 相关数据
  const collapseActiveNames = ref(['1'])
  const accordionActiveName = ref('1')
  
  // Dropdown 相关数据
  const dropdownCommand = ref('')
  
  // Dropdown 点击事件处理
  const handleDropdownClick = (command: any) => {
    dropdownCommand.value = command
    console.log('Dropdown item clicked:', command)
  }
</script>

<template>
  <div class="app-container">
    <!-- 左侧导航 -->
    <nav class="sidebar">
      <div class="nav-header">
        <h2>组件库</h2>
      </div>
      <div class="nav-content">
        <div 
          class="nav-item" 
          :class="{ active: activeMainNav === 'button' }"
          @click="switchMainNav('button')"
        >
          Button 按钮
        </div>
        <div 
          class="nav-item" 
          :class="{ active: activeMainNav === 'alert' }"
          @click="switchMainNav('alert')"
        >
          Alert 警告
        </div>
        <div 
          class="nav-item" 
          :class="{ active: activeMainNav === 'message' }"
          @click="switchMainNav('message')"
        >
          Message 消息
        </div>
        <div 
          class="nav-item" 
          :class="{ active: activeMainNav === 'collapse' }"
          @click="switchMainNav('collapse')"
        >
          Collapse 折叠面板
        </div>
        <div 
          class="nav-item" 
          :class="{ active: activeMainNav === 'dropdown' }"
          @click="switchMainNav('dropdown')"
        >
          Dropdown 下拉菜单
        </div>
        <div 
          class="nav-item" 
          :class="{ active: activeMainNav === 'input' }"
          @click="switchMainNav('input')"
        >
          Input 输入框
        </div>
      </div>
    </nav>
    
    <!-- 右侧内容区 -->
    <main class="main-content">
      <!-- 顶部导航 -->
      <div class="top-nav">
        <div class="nav-title">
          {{ activeMainNav === 'button' ? 'Button 按钮' : 
             activeMainNav === 'alert' ? 'Alert 警告' : 
             activeMainNav === 'message' ? 'Message 消息' :
             activeMainNav === 'collapse' ? 'Collapse 折叠面板' :
             activeMainNav === 'dropdown' ? 'Dropdown 下拉菜单' : 'Input 输入框' }}
        </div>
        
        <!-- 子导航 -->
        <div class="sub-nav">
          <!-- Button 子导航 -->
          <div v-if="activeMainNav === 'button'" class="sub-nav-group">
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'basic' }"
              @click="switchSubNav('basic')"
            >
              基础用法
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'native' }"
              @click="switchSubNav('native')"
            >
              原生类型
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'api' }"
              @click="switchSubNav('api')"
            >
              API
            </div>
          </div>
          
          <!-- Alert 子导航 -->
          <div v-if="activeMainNav === 'alert'" class="sub-nav-group">
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'basic' }"
              @click="switchSubNav('basic')"
            >
              基础用法
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'close' }"
              @click="switchSubNav('close')"
            >
              关闭事件
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'api' }"
              @click="switchSubNav('api')"
            >
              API
            </div>
          </div>
          
          <!-- Message 子导航 -->
          <div v-if="activeMainNav === 'message'" class="sub-nav-group">
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'basic' }"
              @click="switchSubNav('basic')"
            >
              基础用法
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'config' }"
              @click="switchSubNav('config')"
            >
              配置选项
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'api' }"
              @click="switchSubNav('api')"
            >
              API
            </div>
          </div>
          
          <!-- Collapse 子导航 -->
          <div v-if="activeMainNav === 'collapse'" class="sub-nav-group">
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'basic' }"
              @click="switchSubNav('basic')"
            >
              基础用法
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'accordion' }"
              @click="switchSubNav('accordion')"
            >
              手风琴模式
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'api' }"
              @click="switchSubNav('api')"
            >
              API
            </div>
          </div>
          
          <!-- Dropdown 子导航 -->
          <div v-if="activeMainNav === 'dropdown'" class="sub-nav-group">
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'basic' }"
              @click="switchSubNav('basic')"
            >
              基础用法
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'trigger' }"
              @click="switchSubNav('trigger')"
            >
              触发方式
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'api' }"
              @click="switchSubNav('api')"
            >
              API
            </div>
          </div>
          <!-- Input 子导航 -->
          <div v-if="activeMainNav === 'input'" class="sub-nav-group">
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'basic' }"
              @click="switchSubNav('basic')"
            >
              基础用法
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'disabled' }"
              @click="switchSubNav('disabled')"
            >
              禁用状态
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'size' }"
              @click="switchSubNav('size')"
            >
              尺寸
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'clearable' }"
              @click="switchSubNav('clearable')"
            >
              清除功能
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'icon' }"
              @click="switchSubNav('icon')"
            >
              图标
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'wordlimit' }"
              @click="switchSubNav('wordlimit')"
            >
              字数统计
            </div>
            <div 
              class="sub-nav-item" 
              :class="{ active: activeSubNav === 'api' }"
              @click="switchSubNav('api')"
            >
              API
            </div>
          </div>
        </div>
      </div>
      
      <!-- 内容区域 -->
      <div class="content-area">
        <!-- Button 组件内容 -->
        <div v-if="activeMainNav === 'button'">
          <!-- 基础用法 -->
          <div v-if="activeSubNav === 'basic'" class="section">
            <h3>基础用法</h3>
            <div class="button-group">
              <Button type="primary">主要按钮</Button>
              <Button type="success">成功按钮</Button>
              <Button type="danger">危险按钮</Button>
              <Button type="info">信息按钮</Button>
              <Button type="warning">警告按钮</Button>
            </div>
            <CodeBlock v-if="showCode" title="基础用法代码" :code="`<template>
  <Button type='primary'>主要按钮</Button>
  <Button type='success'>成功按钮</Button>
  <Button type='danger'>危险按钮</Button>
  <Button type='info'>信息按钮</Button>
  <Button type='warning'>警告按钮</Button>
</template>

<script setup lang='ts'>
import Button from './components/Button/Button.vue'
</script>`" />
          </div>
          
          <!-- 原生类型 -->
          <div v-if="activeSubNav === 'native'" class="section">
            <h3>原生类型</h3>
            <div class="button-group">
              <Button native-type="button">Button 按钮</Button>
              <Button native-type="submit">Submit 按钮</Button>
              <Button native-type="reset">Reset 按钮</Button>
            </div>
            <CodeBlock v-if="showCode" title="原生类型代码" :code="`<template>
  <Button native-type='button'>Button 按钮</Button>
  <Button native-type='submit'>Submit 按钮</Button>
  <Button native-type='reset'>Reset 按钮</Button>
</template>

<script setup lang='ts'>
import Button from './components/Button/Button.vue'
</script>`" />
          </div>
          
          <!-- API -->
          <div v-if="activeSubNav === 'api'" class="section">
            <h3>API</h3>
            <div class="api-table">
              <table>
                <thead>
                  <tr>
                    <th>属性</th>
                    <th>类型</th>
                    <th>默认值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>type</td>
                    <td>string</td>
                    <td>default</td>
                    <td>按钮类型：primary, success, danger, info, warning</td>
                  </tr>
                  <tr>
                    <td>size</td>
                    <td>string</td>
                    <td>default</td>
                    <td>按钮大小：large, default, small</td>
                  </tr>
                  <tr>
                    <td>disabled</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否禁用</td>
                  </tr>
                  <tr>
                    <td>plain</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否为朴素按钮</td>
                  </tr>
                  <tr>
                    <td>round</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否为圆角按钮</td>
                  </tr>
                  <tr>
                    <td>circle</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否为圆形按钮</td>
                  </tr>
                  <tr>
                    <td>loading</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否显示加载状态</td>
                  </tr>
                  <tr>
                    <td>native-type</td>
                    <td>string</td>
                    <td>button</td>
                    <td>原生按钮类型：button, submit, reset</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <!-- Alert 组件内容 -->
        <div v-if="activeMainNav === 'alert'">
          <!-- 基础用法 -->
          <div v-if="activeSubNav === 'basic'" class="section">
            <h3>基础用法</h3>
            <div class="alert-group">
              <Alert type="success">成功提示</Alert>
              <Alert type="warning">警告提示</Alert>
              <Alert type="danger">错误提示</Alert>
              <Alert type="info">信息提示</Alert>
            </div>
            <CodeBlock v-if="showCode" title="基础用法代码" :code="`<template>
  <Alert type='success'>成功提示</Alert>
  <Alert type='warning'>警告提示</Alert>
  <Alert type='danger'>错误提示</Alert>
  <Alert type='info'>信息提示</Alert>
</template>

<script setup lang='ts'>
import Alert from './components/Alert/Alert.vue'
</script>`" />
          </div>
          
          <!-- 关闭事件 -->
          <div v-if="activeSubNav === 'close'" class="section">
            <h3>关闭事件</h3>
            <div class="alert-group">
              <Alert type="success" show-close @close="handleAlertClose">可关闭的成功提示</Alert>
              <Alert type="warning" show-close @close="handleAlertClose">可关闭的警告提示</Alert>
              <Alert type="danger" show-close @close="handleAlertClose">可关闭的错误提示</Alert>
              <Alert type="info" show-close @close="handleAlertClose">可关闭的信息提示</Alert>
            </div>
            <CodeBlock v-if="showCode" title="关闭事件代码" :code="`<template>
  <Alert type='success' show-close @close='handleAlertClose'>可关闭的成功提示</Alert>
  <Alert type='warning' show-close @close='handleAlertClose'>可关闭的警告提示</Alert>
  <Alert type='danger' show-close @close='handleAlertClose'>可关闭的错误提示</Alert>
  <Alert type='info' show-close @close='handleAlertClose'>可关闭的信息提示</Alert>
</template>

<script setup lang='ts'>
import Alert from './components/Alert/Alert.vue'

const handleAlertClose = () => {
  console.log('Alert closed')
}
</script>`" />
          </div>
          
          <!-- API -->
          <div v-if="activeSubNav === 'api'" class="section">
            <h3>API</h3>
            <div class="api-table">
              <table>
                <thead>
                  <tr>
                    <th>属性</th>
                    <th>类型</th>
                    <th>默认值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>type</td>
                    <td>string</td>
                    <td>info</td>
                    <td>警告类型：success, warning, error, info</td>
                  </tr>
                  <tr>
                    <td>title</td>
                    <td>string</td>
                    <td>''</td>
                    <td>警告标题</td>
                  </tr>
                  <tr>
                    <td>description</td>
                    <td>string</td>
                    <td>''</td>
                    <td>警告描述</td>
                  </tr>
                  <tr>
                    <td>show-close</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否显示关闭按钮</td>
                  </tr>
                  <tr>
                    <td>closable</td>
                    <td>boolean</td>
                    <td>true</td>
                    <td>是否可关闭</td>
                  </tr>
                  <tr>
                    <td>center</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否居中显示</td>
                  </tr>
                  <tr>
                    <td>effect</td>
                    <td>string</td>
                    <td>light</td>
                    <td>主题样式：light, dark</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <!-- Message 组件内容 -->
        <div v-if="activeMainNav === 'message'">
          <!-- 基础用法 -->
          <div v-if="activeSubNav === 'basic'" class="section">
            <h3>基础用法</h3>
            <div class="button-group">
              <Button type="primary" @click="showSuccessMessage">成功消息</Button>
              <Button type="warning" @click="showWarningMessage">警告消息</Button>
              <Button type="danger" @click="showErrorMessage">错误消息</Button>
              <Button type="info" @click="showInfoMessage">信息消息</Button>
            </div>
            <CodeBlock v-if="showCode" title="基础用法代码" :code="`<template>
  <Button type='primary' @click='showSuccessMessage'>成功消息</Button>
  <Button type='warning' @click='showWarningMessage'>警告消息</Button>
  <Button type='danger' @click='showErrorMessage'>错误消息</Button>
  <Button type='info' @click='showInfoMessage'>信息消息</Button>
</template>

<script setup lang='ts'>
import Button from './components/Button/Button.vue'
import MessageService from './components/Message/message'

const showSuccessMessage = () => {
  MessageService.success('这是一条成功消息')
}

const showWarningMessage = () => {
  MessageService.warning('这是一条警告消息')
}

const showErrorMessage = () => {
  MessageService.error('这是一条错误消息')
}

const showInfoMessage = () => {
  MessageService.info('这是一条信息消息')
}
</script>`" />
          </div>
          
          <!-- 配置选项 -->
          <div v-if="activeSubNav === 'config'" class="section">
            <h3>配置选项</h3>
            <div class="button-group">
              <Button type="primary" @click="showCustomMessage">自定义消息</Button>
              <Button type="danger" @click="closeAllMessages">关闭所有消息</Button>
            </div>
            <CodeBlock v-if="showCode" title="配置选项代码" :code="`<template>
  <Button type='primary' @click='showCustomMessage'>自定义消息</Button>
  <Button type='danger' @click='closeAllMessages'>关闭所有消息</Button>
</template>

<script setup lang='ts'>
import Button from './components/Button/Button.vue'
import MessageService from './components/Message/message'

const showCustomMessage = () => {
  MessageService.success({
    message: '这是一条自定义消息',
    duration: 5000,
    showClose: true
  })
}

const closeAllMessages = () => {
  MessageService.closeAll()
}
</script>`" />
          </div>
          
          <!-- API -->
          <div v-if="activeSubNav === 'api'" class="section">
            <h3>API</h3>
            <div class="api-table">
              <h4>MessageService 方法</h4>
              <table>
                <thead>
                  <tr>
                    <th>方法</th>
                    <th>参数</th>
                    <th>返回值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>success</td>
                    <td>message: string</td>
                    <td>MessageInstance</td>
                    <td>显示成功消息</td>
                  </tr>
                  <tr>
                    <td>warning</td>
                    <td>message: string</td>
                    <td>MessageInstance</td>
                    <td>显示警告消息</td>
                  </tr>
                  <tr>
                    <td>error</td>
                    <td>message: string</td>
                    <td>MessageInstance</td>
                    <td>显示错误消息</td>
                  </tr>
                  <tr>
                    <td>info</td>
                    <td>message: string</td>
                    <td>MessageInstance</td>
                    <td>显示信息消息</td>
                  </tr>
                  <tr>
                    <td>show</td>
                    <td>options: MessageOptions</td>
                    <td>MessageInstance</td>
                    <td>显示自定义消息</td>
                  </tr>
                  <tr>
                    <td>closeAll</td>
                    <td>无</td>
                    <td>void</td>
                    <td>关闭所有消息</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="api-table" style="margin-top: 20px;">
              <h4>MessageOptions 配置项</h4>
              <table>
                <thead>
                  <tr>
                    <th>属性</th>
                    <th>类型</th>
                    <th>默认值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>message</td>
                    <td>string</td>
                    <td>''</td>
                    <td>消息内容</td>
                  </tr>
                  <tr>
                    <td>type</td>
                    <td>string</td>
                    <td>info</td>
                    <td>消息类型：success, warning, error, info</td>
                  </tr>
                  <tr>
                    <td>duration</td>
                    <td>number</td>
                    <td>3000</td>
                    <td>消息显示时间（毫秒）</td>
                  </tr>
                  <tr>
                    <td>showClose</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否显示关闭按钮</td>
                  </tr>
                  <tr>
                    <td>onClose</td>
                    <td>() => void</td>
                    <td>undefined</td>
                    <td>关闭回调</td>
                  </tr>
                  <tr>
                    <td>offset</td>
                    <td>number</td>
                    <td>20</td>
                    <td>消息偏移量（像素）</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <!-- Collapse 组件内容 -->
        <div v-if="activeMainNav === 'collapse'">
          <!-- 基础用法 -->
          <div v-if="activeSubNav === 'basic'" class="section">
            <h3>基础用法</h3>
            <div class="collapse-group">
              <Collapse v-model="collapseActiveNames">
                <CollapseItem title="面板 1" name="1">
                  <div>这是面板 1 的内容，点击面板标题可以展开或折叠</div>
                </CollapseItem>
                <CollapseItem title="面板 2" name="2">
                  <div>这是面板 2 的内容，点击面板标题可以展开或折叠</div>
                </CollapseItem>
                <CollapseItem title="面板 3" name="3">
                  <div>这是面板 3 的内容，点击面板标题可以展开或折叠</div>
                </CollapseItem>
              </Collapse>
            </div>
            <CodeBlock v-if="showCode" title="基础用法代码" :code="`<template>
  <Collapse v-model='collapseActiveNames'>
    <CollapseItem title='面板 1' name='1'>
      <div>这是面板 1 的内容，点击面板标题可以展开或折叠</div>
    </CollapseItem>
    <CollapseItem title='面板 2' name='2'>
      <div>这是面板 2 的内容，点击面板标题可以展开或折叠</div>
    </CollapseItem>
    <CollapseItem title='面板 3' name='3'>
      <div>这是面板 3 的内容，点击面板标题可以展开或折叠</div>
    </CollapseItem>
  </Collapse>
</template>

<script setup lang='ts'>
import Collapse from './components/Collapse/Collapse.vue'
import CollapseItem from './components/Collapse/CollapseItem.vue'
import { ref } from 'vue'

const collapseActiveNames = ref(['1'])
</script>`" />
          </div>
          
          <!-- 手风琴模式 -->
          <div v-if="activeSubNav === 'accordion'" class="section">
            <h3>手风琴模式</h3>
            <div class="collapse-group">
              <Collapse v-model="accordionActiveName" :accordion="true">
                <CollapseItem title="手风琴面板 1" name="1">
                  <div>这是手风琴面板 1 的内容，同一时间只能展开一个面板</div>
                </CollapseItem>
                <CollapseItem title="手风琴面板 2" name="2">
                  <div>这是手风琴面板 2 的内容，同一时间只能展开一个面板</div>
                </CollapseItem>
                <CollapseItem title="手风琴面板 3" name="3">
                  <div>这是手风琴面板 3 的内容，同一时间只能展开一个面板</div>
                </CollapseItem>
              </Collapse>
            </div>
            <CodeBlock v-if="showCode" title="手风琴模式代码" :code="`<template>
  <Collapse v-model='accordionActiveName' :accordion='true'>
    <CollapseItem title='手风琴面板 1' name='1'>
      <div>这是手风琴面板 1 的内容，同一时间只能展开一个面板</div>
    </CollapseItem>
    <CollapseItem title='手风琴面板 2' name='2'>
      <div>这是手风琴面板 2 的内容，同一时间只能展开一个面板</div>
    </CollapseItem>
    <CollapseItem title='手风琴面板 3' name='3'>
      <div>这是手风琴面板 3 的内容，同一时间只能展开一个面板</div>
    </CollapseItem>
  </Collapse>
</template>

<script setup lang='ts'>
import Collapse from './components/Collapse/Collapse.vue'
import CollapseItem from './components/Collapse/CollapseItem.vue'
import { ref } from 'vue'

const accordionActiveName = ref('1')
</script>`" />
          </div>
          
          <!-- API -->
          <div v-if="activeSubNav === 'api'" class="section">
            <h3>API</h3>
            <div class="api-table">
              <h4>Collapse 组件</h4>
              <table>
                <thead>
                  <tr>
                    <th>属性</th>
                    <th>类型</th>
                    <th>默认值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>modelValue</td>
                    <td>string | string[]</td>
                    <td>''</td>
                    <td>当前激活的面板名称</td>
                  </tr>
                  <tr>
                    <td>accordion</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否开启手风琴模式</td>
                  </tr>
                  <tr>
                    <td>name</td>
                    <td>string</td>
                    <td>''</td>
                    <td>折叠面板的名称</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="api-table" style="margin-top: 20px;">
              <h4>CollapseItem 组件</h4>
              <table>
                <thead>
                  <tr>
                    <th>属性</th>
                    <th>类型</th>
                    <th>默认值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>title</td>
                    <td>string</td>
                    <td>''</td>
                    <td>面板标题</td>
                  </tr>
                  <tr>
                    <td>name</td>
                    <td>string</td>
                    <td>''</td>
                    <td>面板唯一标识</td>
                  </tr>
                  <tr>
                    <td>disabled</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否禁用</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <!-- Dropdown 组件内容 -->
        <div v-if="activeMainNav === 'dropdown'">
          <!-- 基础用法 -->
          <div v-if="activeSubNav === 'basic'" class="section">
            <h3>基础用法</h3>
            <div class="dropdown-group">
              <Dropdown @click="handleDropdownClick">
                <Button type="primary">下拉菜单</Button>
                <template #dropdown>
                  <DropdownItem command="option1">选项 1</DropdownItem>
                  <DropdownItem command="option2">选项 2</DropdownItem>
                  <DropdownItem command="option3">选项 3</DropdownItem>
                  <DropdownItem command="option4" disabled>禁用选项</DropdownItem>
                  <DropdownItem command="option5" divided>分割线选项</DropdownItem>
                </template>
              </Dropdown>
              <div style="margin-top: 20px;">
                <p>点击的选项：{{ dropdownCommand }}</p>
              </div>
            </div>
            <CodeBlock v-if="showCode" title="基础用法代码" :code="`<template>\n  <Dropdown @click='handleDropdownClick'>\n    <Button type='primary'>下拉菜单</Button>\n    <template #dropdown>\n      <DropdownItem command='option1'>选项 1</DropdownItem>\n      <DropdownItem command='option2'>选项 2</DropdownItem>\n      <DropdownItem command='option3'>选项 3</DropdownItem>\n      <DropdownItem command='option4' disabled>禁用选项</DropdownItem>\n      <DropdownItem command='option5' divided>分割线选项</DropdownItem>\n    </template>\n  </Dropdown>\n  <div style='margin-top: 20px;'>\n    <p>点击的选项：{{ dropdownCommand }}</p>\n  </div>\n</template>\n\n<script setup lang='ts'>\nimport Dropdown from './components/Dropdown/Dropdown.vue'\nimport DropdownItem from './components/Dropdown/DropdownItem.vue'\nimport Button from './components/Button/Button.vue'\nimport { ref } from 'vue'\n\nconst dropdownCommand = ref('')\n\nconst handleDropdownClick = (command: any) => {\n  dropdownCommand.value = command\n}\n</script>`" />
          </div>
          
          <!-- 触发方式 -->
          <div v-if="activeSubNav === 'trigger'" class="section">
            <h3>触发方式</h3>
            <div class="dropdown-group">
              <div style="margin-bottom: 20px;">
                <h4>点击触发</h4>
                <Dropdown trigger="click" @click="handleDropdownClick">
                  <Button type="success">点击下拉</Button>
                  <template #dropdown>
                    <DropdownItem command="click1">选项 1</DropdownItem>
                    <DropdownItem command="click2">选项 2</DropdownItem>
                    <DropdownItem command="click3">选项 3</DropdownItem>
                  </template>
                </Dropdown>
              </div>
              <div>
                <h4>悬停触发</h4>
                <Dropdown trigger="hover" @click="handleDropdownClick">
                  <Button type="warning">悬停下拉</Button>
                  <template #dropdown>
                    <DropdownItem command="hover1">选项 1</DropdownItem>
                    <DropdownItem command="hover2">选项 2</DropdownItem>
                    <DropdownItem command="hover3">选项 3</DropdownItem>
                  </template>
                </Dropdown>
              </div>
            </div>
            <CodeBlock v-if="showCode" title="触发方式代码" :code="`<template>\n  <div>\n    <div style='margin-bottom: 20px;'>\n      <h4>点击触发</h4>\n      <Dropdown trigger='click' @click='handleDropdownClick'>\n        <Button type='success'>点击下拉</Button>\n        <template #dropdown>\n          <DropdownItem command='click1'>选项 1</DropdownItem>\n          <DropdownItem command='click2'>选项 2</DropdownItem>\n          <DropdownItem command='click3'>选项 3</DropdownItem>\n        </template>\n      </Dropdown>\n    </div>\n    <div>\n      <h4>悬停触发</h4>\n      <Dropdown trigger='hover' @click='handleDropdownClick'>\n        <Button type='warning'>悬停下拉</Button>\n        <template #dropdown>\n          <DropdownItem command='hover1'>选项 1</DropdownItem>\n          <DropdownItem command='hover2'>选项 2</DropdownItem>\n          <DropdownItem command='hover3'>选项 3</DropdownItem>\n        </template>\n      </Dropdown>\n    </div>\n  </div>\n</template>\n\n<script setup lang='ts'>\nimport Dropdown from './components/Dropdown/Dropdown.vue'\nimport DropdownItem from './components/Dropdown/DropdownItem.vue'\nimport Button from './components/Button/Button.vue'\n\nconst handleDropdownClick = (command: any) => {\n  console.log('Dropdown item clicked:', command)\n}\n</script>`" />
          </div>
          
          <!-- API -->
          <div v-if="activeSubNav === 'api'" class="section">
            <h3>API</h3>
            <div class="api-table">
              <h4>Dropdown 组件</h4>
              <table>
                <thead>
                  <tr>
                    <th>属性</th>
                    <th>类型</th>
                    <th>默认值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>trigger</td>
                    <td>string</td>
                    <td>click</td>
                    <td>触发方式：click / hover</td>
                  </tr>
                  <tr>
                    <td>placement</td>
                    <td>string</td>
                    <td>bottom</td>
                    <td>菜单位置：top / top-start / top-end / bottom / bottom-start / bottom-end</td>
                  </tr>
                  <tr>
                    <td>showPopperArrow</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否显示箭头</td>
                  </tr>
                  <tr>
                    <td>hideAfter</td>
                    <td>number</td>
                    <td>200</td>
                    <td>悬停触发时的延迟隐藏时间（毫秒）</td>
                  </tr>
                  <tr>
                    <td>disabled</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否禁用</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="api-table" style="margin-top: 20px;">
              <h4>DropdownItem 组件</h4>
              <table>
                <thead>
                  <tr>
                    <th>属性</th>
                    <th>类型</th>
                    <th>默认值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>command</td>
                    <td>any</td>
                    <td>undefined</td>
                    <td>点击时触发的命令</td>
                  </tr>
                  <tr>
                    <td>disabled</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否禁用</td>
                  </tr>
                  <tr>
                    <td>divided</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否显示分割线</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <!-- Input 组件内容 -->
        <div v-if="activeMainNav === 'input'">
          <!-- 基础用法 -->
          <div v-if="activeSubNav === 'basic'" class="section">
            <h3>基础用法</h3>
            <div class="input-group">
              <Input v-model="inputValue" placeholder="请输入内容" />
              <div style="margin-top: 10px;">
                <p>输入值：{{ inputValue }}</p>
              </div>
            </div>
            <CodeBlock v-if="showCode" title="基础用法代码" :code="`<template>
  <Input v-model='inputValue' placeholder='请输入内容' />
  <div style='margin-top: 10px;'>
    <p>输入值：{{ inputValue }}</p>
  </div>
</template>

<script setup lang='ts'>
import Input from './components/Input/Input.vue'
import { ref } from 'vue'

const inputValue = ref('')
</script>`" />
          </div>
          
          <!-- 禁用状态 -->
          <div v-if="activeSubNav === 'disabled'" class="section">
            <h3>禁用状态</h3>
            <div class="input-group">
              <Input v-model="inputValue" placeholder="禁用状态" disabled />
            </div>
            <CodeBlock v-if="showCode" title="禁用状态代码" :code="`<template>
  <Input v-model='inputValue' placeholder='禁用状态' disabled />
</template>

<script setup lang='ts'>
import Input from './components/Input/Input.vue'
import { ref } from 'vue'

const inputValue = ref('')
</script>`" />
          </div>
          
          <!-- 尺寸 -->
          <div v-if="activeSubNav === 'size'" class="section">
            <h3>尺寸</h3>
            <div class="input-group">
              <Input v-model="inputValue" placeholder="大尺寸" size="large" style="margin-bottom: 10px;" />
              <Input v-model="inputValue" placeholder="默认尺寸" size="default" style="margin-bottom: 10px;" />
              <Input v-model="inputValue" placeholder="小尺寸" size="small" />
            </div>
            <CodeBlock v-if="showCode" title="尺寸代码" :code="`<template>
  <Input v-model='inputValue' placeholder='大尺寸' size='large' style='margin-bottom: 10px;' />
  <Input v-model='inputValue' placeholder='默认尺寸' size='default' style='margin-bottom: 10px;' />
  <Input v-model='inputValue' placeholder='小尺寸' size='small' />
</template>

<script setup lang='ts'>
import Input from './components/Input/Input.vue'
import { ref } from 'vue'

const inputValue = ref('')
</script>`" />
          </div>
          
          <!-- 清除功能 -->
          <div v-if="activeSubNav === 'clearable'" class="section">
            <h3>清除功能</h3>
            <div class="input-group">
              <Input v-model="inputValue" placeholder="可清除" clearable />
            </div>
            <CodeBlock v-if="showCode" title="清除功能代码" :code="`<template>
  <Input v-model='inputValue' placeholder='可清除' clearable />
</template>

<script setup lang='ts'>
import Input from './components/Input/Input.vue'
import { ref } from 'vue'

const inputValue = ref('')
</script>`" />
          </div>
          
          <!-- 图标 -->
          <div v-if="activeSubNav === 'icon'" class="section">
            <h3>图标</h3>
            <div class="input-group">
              <Input v-model="inputValue" placeholder="带前缀图标" prefixIcon="🔍" style="margin-bottom: 10px;" />
              <Input v-model="inputValue" placeholder="带后缀图标" suffixIcon="📅" />
            </div>
            <CodeBlock v-if="showCode" title="图标代码" :code="`<template>
  <Input v-model='inputValue' placeholder='带前缀图标' prefixIcon='🔍' style='margin-bottom: 10px;' />
  <Input v-model='inputValue' placeholder='带后缀图标' suffixIcon='📅' />
</template>

<script setup lang='ts'>
import Input from './components/Input/Input.vue'
import { ref } from 'vue'

const inputValue = ref('')
</script>`" />
          </div>
          
          <!-- 字数统计 -->
          <div v-if="activeSubNav === 'wordlimit'" class="section">
            <h3>字数统计</h3>
            <div class="input-group">
              <Input v-model="inputValue" placeholder="请输入内容" :maxLength="20" showWordLimit />
            </div>
            <CodeBlock v-if="showCode" title="字数统计代码" :code="`<template>
  <Input v-model='inputValue' placeholder='请输入内容' maxLength='20' showWordLimit />
</template>

<script setup lang='ts'>
import Input from './components/Input/Input.vue'
import { ref } from 'vue'

const inputValue = ref('')
</script>`" />
          </div>
          
          <!-- API -->
          <div v-if="activeSubNav === 'api'" class="section">
            <h3>API</h3>
            <div class="api-table">
              <h4>Input 组件</h4>
              <table>
                <thead>
                  <tr>
                    <th>属性</th>
                    <th>类型</th>
                    <th>默认值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>modelValue</td>
                    <td>string</td>
                    <td>''</td>
                    <td>绑定值</td>
                  </tr>
                  <tr>
                    <td>type</td>
                    <td>string</td>
                    <td>text</td>
                    <td>输入框类型</td>
                  </tr>
                  <tr>
                    <td>placeholder</td>
                    <td>string</td>
                    <td>''</td>
                    <td>占位符</td>
                  </tr>
                  <tr>
                    <td>disabled</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否禁用</td>
                  </tr>
                  <tr>
                    <td>size</td>
                    <td>string</td>
                    <td>default</td>
                    <td>尺寸：large / default / small</td>
                  </tr>
                  <tr>
                    <td>clearable</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否可清除</td>
                  </tr>
                  <tr>
                    <td>prefixIcon</td>
                    <td>string</td>
                    <td>''</td>
                    <td>前缀图标</td>
                  </tr>
                  <tr>
                    <td>suffixIcon</td>
                    <td>string</td>
                    <td>''</td>
                    <td>后缀图标</td>
                  </tr>
                  <tr>
                    <td>readonly</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否只读</td>
                  </tr>
                  <tr>
                    <td>maxLength</td>
                    <td>number</td>
                    <td>undefined</td>
                    <td>最大输入长度</td>
                  </tr>
                  <tr>
                    <td>showWordLimit</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否显示字数统计</td>
                  </tr>
                  <tr>
                    <td>autofocus</td>
                    <td>boolean</td>
                    <td>false</td>
                    <td>是否自动聚焦</td>
                  </tr>
                  <tr>
                    <td>autocomplete</td>
                    <td>string</td>
                    <td>off</td>
                    <td>自动完成</td>
                  </tr>
                  <tr>
                    <td>name</td>
                    <td>string</td>
                    <td>''</td>
                    <td>原生name属性</td>
                  </tr>
                  <tr>
                    <td>id</td>
                    <td>string</td>
                    <td>''</td>
                    <td>原生id属性</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="api-table" style="margin-top: 20px;">
              <h4>事件</h4>
              <table>
                <thead>
                  <tr>
                    <th>事件名</th>
                    <th>说明</th>
                    <th>参数</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>input</td>
                    <td>输入时触发</td>
                    <td>value: string</td>
                  </tr>
                  <tr>
                    <td>focus</td>
                    <td>聚焦时触发</td>
                    <td>event: FocusEvent</td>
                  </tr>
                  <tr>
                    <td>blur</td>
                    <td>失焦时触发</td>
                    <td>event: FocusEvent</td>
                  </tr>
                  <tr>
                    <td>clear</td>
                    <td>点击清除按钮时触发</td>
                    <td>无</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      
      <SourceCodeButton :isShowing="showCode" @toggle="toggleCode" />
    </main>
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
  font-family: var(--font);
  background: var(--bg);
  color: var(--text);
}

/* 左侧导航 */
.sidebar {
  width: 200px;
  background: var(--sidebar-bg);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
}

.nav-header {
  padding: 20px;
  border-bottom: 1px solid var(--border);
}

.nav-header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-h);
}

.nav-content {
  flex: 1;
  padding: 10px 0;
  overflow-y: auto;
}

.nav-item {
  padding: 12px 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  color: var(--text);
}

.nav-item:hover {
  background: var(--hover-bg);
  color: var(--accent);
}

.nav-item.active {
  background: var(--active-bg);
  color: var(--accent);
  border-right: 3px solid var(--accent);
}

/* 右侧内容区 */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 顶部导航 */
.top-nav {
  padding: 20px;
  border-bottom: 1px solid var(--border);
  background: var(--header-bg);
}

.nav-title {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  color: var(--text-h);
}

/* 子导航 */
.sub-nav {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.sub-nav-group {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.sub-nav-item {
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  color: var(--text);
  background: var(--sub-nav-bg);
  border: 1px solid var(--border);
}

.sub-nav-item:hover {
  background: var(--hover-bg);
  color: var(--accent);
  border-color: var(--accent);
}

.sub-nav-item.active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

/* 内容区域 */
.content-area {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background: var(--content-bg);
}

.section {
  margin-bottom: 30px;
}

.section h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 15px;
  color: var(--text-h);
}

/* 按钮组 */
.button-group {
  display: flex;
  gap: 12px;
  margin-bottom: 15px;
  flex-wrap: wrap;
}

/* 输入框组 */
.input-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 15px;
  width: 300px;
}

/* 警告组 */
.alert-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 15px;
  max-width: 600px;
}

/* 折叠面板组 */
.collapse-group {
  margin-bottom: 15px;
  width: 100%;
  max-width: 600px;
}

/* 下拉菜单组 */
.dropdown-group {
  margin-bottom: 15px;
  width: 100%;
  max-width: 600px;
}

/* API 表格 */
.api-table {
  overflow-x: auto;
  margin-bottom: 20px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--card-bg);
}

.api-table h4 {
  margin: 0;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 600;
  border-bottom: 1px solid var(--border);
  color: var(--text-h);
}

.api-table table {
  width: 100%;
  border-collapse: collapse;
}

.api-table th,
.api-table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid var(--border);
  font-size: 14px;
}

.api-table th {
  background: var(--table-header-bg);
  font-weight: 600;
  color: var(--text-h);
  white-space: nowrap;
}

.api-table tr:last-child td {
  border-bottom: none;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .app-container {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
    height: 60px;
    flex-direction: row;
    overflow-x: auto;
  }
  
  .nav-header {
    display: none;
  }
  
  .nav-content {
    display: flex;
    flex: 1;
    padding: 0;
  }
  
  .nav-item {
    border-right: 1px solid var(--border);
    border-bottom: none;
    white-space: nowrap;
  }
  
  .nav-item.active {
    border-right: 1px solid var(--border);
    border-bottom: 3px solid var(--accent);
  }
  
  .button-group {
    flex-direction: column;
  }
  
  .alert-group {
    max-width: 100%;
  }
  
  .collapse-group {
    max-width: 100%;
  }
  
  .dropdown-group {
    max-width: 100%;
  }
}
</style>

<style>
/* 全局样式变量 */
:root {
  /* 颜色 */
  --bg: #f5f7fa;
  --sidebar-bg: #fff;
  --header-bg: #fff;
  --content-bg: #fff;
  --card-bg: #fff;
  --text: #303133;
  --text-h: #000;
  --text-l: #909399;
  --accent: #409eff;
  --success: #67c23a;
  --warning: #e6a23c;
  --danger: #f56c6c;
  --info: #909399;
  --border: #e4e7ed;
  --hover-bg: #ecf5ff;
  --active-bg: #ecf5ff;
  --sub-nav-bg: #f5f7fa;
  --table-header-bg: #f5f7fa;
  --code-bg: #f5f5f5;
  
  /* 字体 */
  --font: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif;
  --mono: 'Courier New', Courier, monospace;
  
  /* 阴影 */
  --shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 4px 16px 0 rgba(0, 0, 0, 0.12);
  
  /* 圆角 */
  --radius: 4px;
  --radius-lg: 8px;
  
  /* 间距 */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 12px;
  --spacing-lg: 16px;
  --spacing-xl: 24px;
}

/* 全局重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font);
  font-size: 14px;
  line-height: 1.5;
  color: var(--text);
  background: var(--bg);
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: var(--bg);
}

::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--text-l);
}
</style>