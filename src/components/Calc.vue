<template>
    <div class="flex justify-center">
        <div>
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

            <br />
            <br />

            <div>
                <article class="prose pb-5">
                    <h2>Ratio</h2>
                </article>
                <div class="grid grid-cols-2 gap-5">
                    <p class="flex items-center">Reference's monthy</p>
                    <input
                        type="number"
                        class="input select-none"
                        v-model="ref_monthy"
                    />
                    <p class="flex items-center">Target's monthy</p>
                    <input
                        type="number"
                        class="input select-none"
                        v-model="target_monthy"
                    />
                    <p class="flex items-center">Ratio to reference</p>
                    <p class="flex items-center">{{ ratio }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup type="ts">
import { computed, ref } from 'vue';
import { calcuate_monthy, calcuate_ratio_to_ref } from '../lib/calc';

const true_listeners = ref(0);
const artist_monthy = computed(() => calcuate_monthy(true_listeners.value))

const ref_monthy = ref(0);
const target_monthy = ref(0);
const ratio = computed(() => calcuate_ratio_to_ref(ref_monthy.value, target_monthy.value))
</script>
