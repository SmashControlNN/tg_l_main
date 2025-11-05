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
  color: var(--color-text);
  margin-bottom: var(--spacing-xl);
  text-align: center;
  font-size: var(--font-size-3xl);
}

.profiles-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.add-profile-form {
  background: var(--color-bg);
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.form-group {
  margin-bottom: var(--spacing-md);
}

label {
  display: block;
  margin-bottom: var(--spacing-sm);
  font-weight: 500;
  color: var(--color-text);
}

input[type="text"] {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  font-size: var(--font-size-base);
  transition: var(--transition-fast);
}

input[type="text"]:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px rgba(66, 184, 131, 0.2);
}

button {
  cursor: pointer;
  font-weight: 500;
  border-radius: var(--radius);
  padding: var(--spacing-sm) var(--spacing-md);
  transition: var(--transition-fast);
  border: none;
}

.btn-add {
  background-color: var(--color-primary);
  color: white;
  padding: 0.75rem var(--spacing-lg);
  font-size: var(--font-size-base);
  margin-top: var(--spacing-sm);
}

.btn-add:hover:not(:disabled) {
  background-color: var(--color-primary-hover);
}

.btn-add:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.profiles-list {
  background: var(--color-bg);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

h3 {
  margin: 0 0 var(--spacing-lg) 0;
  color: var(--color-text);
  font-size: var(--font-size-xl);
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
  padding: var(--spacing-md) var(--spacing-lg);
  border-bottom: 1px solid var(--color-border);
  transition: var(--transition-fast);
}

.profile-item:last-child {
  border-bottom: none;
}

.profile-item:hover {
  background-color: var(--color-bg-secondary);
}

.profile-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.profile-name {
  font-weight: 500;
  color: var(--color-text);
}

.profile-date {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.btn-delete {
  background: none;
  color: var(--color-error);
  font-size: var(--font-size-xl);
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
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
  padding: var(--spacing-xl);
  text-align: center;
  color: var(--color-text-secondary);
}

.error-message {
  color: var(--color-error);
  background-color: rgba(239, 68, 68, 0.1);
  border: 1px solid var(--color-error);
  padding: 0.75rem var(--spacing-md);
  border-radius: var(--radius);
  margin-top: var(--spacing-md);
  font-size: var(--font-size-sm);
}

</style>
