<template>
    <div class="flex justify-center">
        <div class="grid grid-cols-2 gap-5">
            <p class="flex items-center">Artist's monthy listeners</p>
            <input
                type="number"
                class="input select-none"
                v-model="true_listeners"
            />
            <p class="flex items-center">Artist's monthy</p>
            <p class="flex items-center">{{ artist_monthy }}</p>
        </div>
    </div>
</template>

<script setup type="ts">
import { computed, ref } from 'vue';
import { calcuate_monthy } from '../lib/calc';

const true_listeners = ref(0);
const artist_monthy = computed(() => calcuate_monthy(true_listeners.value))
</script>
