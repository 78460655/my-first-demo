
<template>
  <div style="padding: 40px; max-width: 800px; margin: 0 auto;">
    <h2 style="text-align: center; color: #409EFF;">Kali 全栈开发后台 Demo</h2>

    <div style="margin-bottom: 20px; display: flex; gap: 10px;">
      <el-input v-model="newUser.name" placeholder="请输入姓名" style="width: 200px;" />
      <el-input v-model="newUser.email" placeholder="请输入邮箱" style="width: 200px;" />
      <el-button type="primary" @click="addUser">添加新用户</el-button>
    </div>

    <el-table :data="users" border stripe style="width: 100%">
      
      <el-table-column prop="id" label="ID" width="80" align="center" />
      <el-table-column prop="name" label="姓名" width="180" />
      <el-table-column prop="email" label="邮箱" />
      
      <el-table-column label="操作" width="120" align="center">
        <template #default="scope">
          <el-button type="danger" size="small" @click="deleteUser(scope.row.id)">
            删除
          </el-button>
        </template>
      </el-table-column>
      
    </el-table>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const users = ref([])
const newUser = ref({ name: '', email: '' })
const API_URL = 'http://localhost:8080/api/users'

// 获取数据
const fetchUsers = async () => {
  try {
    const res = await axios.get(API_URL)
    users.value = res.data
  } catch (e) {
    alert("后端接口连接失败，请确认后端 8080 端口是否在运行！")
  }
}

// 提交数据
const addUser = async () => {
  if (!newUser.value.name || !newUser.value.email) return
  try {
    await axios.post(API_URL, newUser.value)
    newUser.value = { name: '', email: '' } // 清空表单
    fetchUsers() // 刷新列表
  } catch (e) {
    console.error(e)
  }
}
// 在 addUser 函数下面添加
const deleteUser = async (id) => {
  if (confirm('确定要删除这个用户吗？')) {
    try {
      await axios.delete(`${API_URL}/${id}`) // 发送 DELETE 请求
      fetchUsers() // 删除成功后重新加载列表
    } catch (e) {
      alert("删除失败")
    }
  }
}


onMounted(fetchUsers)
</script>
