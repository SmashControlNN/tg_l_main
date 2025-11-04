<template>
  <div class="profiles-view">
    <div class="container">
      <h1>Profiles Management</h1>
    <div class="add-profile-form">
      <h3>Add New Profile</h3>
      <form @submit.prevent="addProfile">
        <div class="form-group">
          <label for="name">Name:</label>
          <input
            type="text"
            id="name"
            v-model="newProfile.name"
            required
            :disabled="isAdding"
            placeholder="Enter name"
          />
        </div>
        <button type="submit" :disabled="isAdding || !newProfile.name.trim()" class="btn-add">
          <span v-if="isAdding">Adding...</span>
          <span v-else>Add Profile</span>
        </button>
        <div v-if="addError" class="error-message">{{ addError }}</div>
      </form>
    </div>

    <div class="profiles-list">
      <h3>Profiles List</h3>
      <div v-if="loading" class="loading">Loading profiles...</div>
      <div v-else-if="error" class="error-message">{{ error.message }}</div>
      <div v-else-if="profiles.length === 0" class="no-profiles">
        No profiles found. Add one above!
      </div>
      <ul v-else class="profiles">
        <li v-for="profile in profiles" :key="profile.id" class="profile-item">
          <div class="profile-info">
            <span class="profile-name">{{ profile.name }}</span>
            <span class="profile-date">{{ formatDate(profile.created_at) }}</span>
          </div>
          <button 
            @click="deleteProfile(profile.id)" 
            class="btn-delete"
            :disabled="isDeleting === profile.id"
            title="Delete profile"
          >
            {{ isDeleting === profile.id ? 'Deleting...' : '×' }}
          </button>
        </li>
      </ul>
    </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'
import { supabase } from '../supabase'

export default {
  name: 'ProfilesList',
  setup() {
    const profiles = ref([])
    const loading = ref(true)
    const error = ref(null)
    const newProfile = ref({ name: '' })
    const isAdding = ref(false)
    const isDeleting = ref(null)
    const addError = ref('')

    async function fetchProfiles() {
      try {
        loading.value = true
        const { data, error: fetchError } = await supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false })
        
        if (fetchError) throw fetchError
        profiles.value = data
      } catch (err) {
        console.error('Error fetching profiles:', err)
        error.value = err
      } finally {
        loading.value = false
      }
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    const addProfile = async () => {
      if (!newProfile.value.name.trim()) return
      
      isAdding.value = true
      addError.value = ''
      
      try {
        const { data, error: insertError } = await supabase
          .from('profiles')
          .insert([{ name: newProfile.value.name.trim() }])
          .select()
        
        if (insertError) throw insertError
        
        if (data && data.length > 0) {
          profiles.value = [data[0], ...profiles.value]
          newProfile.value.name = ''
        }
      } catch (err) {
        console.error('Error adding profile:', err)
        addError.value = 'Failed to add profile. Please try again.'
      } finally {
        isAdding.value = false
      }
    }

    const deleteProfile = async (id) => {
      if (!confirm('Are you sure you want to delete this profile?')) return
      
      isDeleting.value = id
      
      try {
        const { error: deleteError } = await supabase
          .from('profiles')
          .delete()
          .eq('id', id)
        
        if (deleteError) throw deleteError
        
        profiles.value = profiles.value.filter(profile => profile.id !== id)
      } catch (err) {
        console.error('Error deleting profile:', err)
        error.value = { message: 'Failed to delete profile' }
      } finally {
        isDeleting.value = null
      }
    }

    onMounted(() => {
      fetchProfiles()
    })

    return {
      profiles,
      loading,
      error,
      newProfile,
      isAdding,
      isDeleting,
      addError,
      addProfile,
      deleteProfile,
      formatDate
    }
  }
}
</script>

<style scoped>
.profiles-view {
  width: 100%;
  min-height: 100%;
  padding: 2rem 0;
}

.profiles-view .container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.profiles-view h1 {
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;
  font-size: 2rem;
}

.profiles-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.add-profile-form {
  background: #ffffff;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #333;
}

input[type="text"] {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

input[type="text"]:focus {
  outline: none;
  border-color: #646cff;
  box-shadow: 0 0 0 2px rgba(100, 108, 255, 0.1);
}

button {
  cursor: pointer;
  font-weight: 500;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  transition: all 0.2s;
  border: none;
}

.btn-add {
  background-color: #646cff;
  color: white;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  margin-top: 0.5rem;
}

.btn-add:hover:not(:disabled) {
  background-color: #4f56d9;
}

.btn-add:disabled {
  background-color: #a5a5a5;
  cursor: not-allowed;
  opacity: 0.7;
}

.profiles-list {
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

h3 {
  margin: 0 0 1.5rem 0;
  color: #333;
  font-size: 1.25rem;
}

.profiles {
  list-style: none;
  padding: 0;
  margin: 0;
}

.profile-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.2s;
}

.profile-item:last-child {
  border-bottom: none;
}

.profile-item:hover {
  background-color: #f9f9f9;
}

.profile-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.profile-name {
  font-weight: 500;
  color: #333;
}

.profile-date {
  font-size: 0.85rem;
  color: #666;
}

.btn-delete {
  background: none;
  color: #ff4d4f;
  font-size: 1.25rem;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  padding: 0;
}

.btn-delete:hover:not(:disabled) {
  background-color: #fff1f0;
}

.btn-delete:disabled {
  color: #ffa39e;
  cursor: not-allowed;
}

.loading, .no-profiles {
  padding: 2rem;
  text-align: center;
  color: #666;
}

.error-message {
  color: #ff4d4f;
  background-color: #fff1f0;
  border: 1px solid #ffccc7;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  margin-top: 1rem;
  font-size: 0.9rem;
}

/* Dark mode support */
/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .profiles-view h1 {
    color: #f7fafc;
  }
  .add-profile-form,
  .profiles-list {
    background: #1e1e1e;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
  
  h3, .profile-name {
    color: #f0f0f0;
  }
  
  .profile-date {
    color: #999;
  }
  
  input[type="text"] {
    background-color: #2d2d2d;
    border-color: #444;
    color: #f0f0f0;
  }
  
  .profile-item:hover {
    background-color: #2a2a2a;
  }
  
  .btn-delete:hover:not(:disabled) {
    background-color: #2a1a1a;
  }
}
</style>
