<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'

const steps = [
  { label: '拆分组件', code: 'COMPONENT', detail: '把看板拆为任务列、任务卡片、表单和筛选栏。' },
  { label: '设计状态', code: 'STATE', detail: '保存任务和筛选条件，从它们计算列表与计数。' },
  { label: '连接事件', code: 'EVENT', detail: '用表单与按钮完成新增任务、编辑和状态切换。' },
  { label: '保存并验证', code: 'VERIFY', detail: '同步本地存储，通过刷新和异常输入检查恢复行为。' },
]

const guides = [
  {
    label: '技术地图',
    symbol: '⌘',
    color: 'violet',
    detail: '掌握组件、JSX、状态建模、表单、Hooks 和交互测试。',
    link: '/guide/skills.html',
  },
  {
    label: '六周学习路线',
    symbol: '≋',
    color: 'mint',
    detail: '用每周的产出和验收条件规划学习，再按可用时间调整节奏。',
    link: '/guide/roadmap.html',
  },
  {
    label: '实战项目',
    symbol: '>_',
    color: 'peach',
    detail: '做出能编辑、筛选任务，并在刷新后恢复数据的看板。',
    link: '/guide/project.html',
  },
]

const records = [
  { label: '学习笔记', detail: '整理概念、实验结果和参考资料', link: '/notes/' },
  { label: '问题与复盘', detail: '记录现象、定位原因并验证修复', link: '/issues/' },
]

const activeStep = ref(0)
</script>

<template>
  <div class="lab-home">
    <section class="lab-hero" aria-labelledby="lab-title">
      <div class="lab-shell lab-hero-grid">
        <div class="lab-intro">
          <p class="lab-kicker"><span aria-hidden="true"></span> 前端开发者的 React 学习手册</p>
          <h1 id="lab-title">从前端出发，<br /><span>学会 React</span></h1>
          <p class="lab-summary">
            从第一个 JSX 组件出发，用六周掌握状态、表单、Hooks 和交互测试。
          </p>
          <div class="lab-actions">
            <a class="lab-action primary" :href="withBase('/guide/')">
              开始学习 <span aria-hidden="true">↗</span>
            </a>
            <a class="lab-action secondary" :href="withBase('/guide/roadmap.html')">查看六周路线</a>
          </div>
        </div>

        <div class="lab-diagram">
          <section class="lab-panel" aria-labelledby="lab-flow-title">
            <div class="lab-panel-head">
              <div class="lab-panel-title">
                <span class="lab-panel-icon" aria-hidden="true">⌘</span>
                <h2 id="lab-flow-title">任务看板实现流程</h2>
              </div>
              <span class="lab-panel-context">React 实战</span>
            </div>
            <ol class="lab-steps" aria-label="选择步骤查看说明">
              <li v-for="(step, index) in steps" :key="step.code">
                <button
                  class="lab-step"
                  type="button"
                  :aria-pressed="activeStep === index"
                  aria-controls="lab-step-detail"
                  @click="activeStep = index"
                >
                  <span class="lab-step-index" aria-hidden="true">{{ index + 1 }}</span>
                  <span class="lab-step-label">{{ step.label }}</span>
                  <span class="lab-step-code">{{ step.code }}</span>
                </button>
              </li>
            </ol>
            <p id="lab-step-detail" class="lab-step-detail" aria-live="polite">
              {{ steps[activeStep].detail }}
            </p>
          </section>
        </div>
      </div>
    </section>

    <section class="lab-shell lab-guides" aria-labelledby="lab-guides-title">
      <div class="lab-section-heading">
        <h2 id="lab-guides-title">学习计划</h2>
        <p>先看技术全貌，再按路线动手。</p>
      </div>
      <div class="lab-guide-grid">
        <a v-for="guide in guides" :key="guide.link" class="lab-card" :href="withBase(guide.link)">
          <div class="lab-card-top" aria-hidden="true">
            <span class="lab-card-icon" :class="guide.color">{{ guide.symbol }}</span>
            <span class="lab-card-arrow">↗</span>
          </div>
          <h3>{{ guide.label }}</h3>
          <p>{{ guide.detail }}</p>
        </a>
      </div>
    </section>

    <section class="lab-shell lab-records" aria-labelledby="lab-records-title">
      <div class="lab-section-heading">
        <h2 id="lab-records-title">知识笔记</h2>
      </div>
      <div class="lab-record-grid">
        <a v-for="record in records" :key="record.link" class="lab-record" :href="withBase(record.link)">
          <div>
            <h3>{{ record.label }}</h3>
            <p>{{ record.detail }}</p>
          </div>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  </div>
</template>
