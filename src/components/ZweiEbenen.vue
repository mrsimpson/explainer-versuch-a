<script setup lang="ts">
// An utterance with its two levels side by side. Logic in ZweiEbenen.ts.
import { computed, ref, useId } from "vue";
import { generate, type Answer, type Fall } from "./ZweiEbenen.ts";

const props = defineProps<{ faelle: Fall[]; seed: number; checked: boolean }>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const id = useId();
const task = computed(() => generate(props.seed, props));
const sache = ref<number>();
const beziehung = ref<number>();

function choose(level: "sache" | "beziehung", index: number): void {
  if (level === "sache") sache.value = index;
  else beziehung.value = index;
  emit(
    "answer",
    sache.value === undefined || beziehung.value === undefined
      ? undefined
      : { sache: sache.value, beziehung: beziehung.value },
  );
}
</script>

<template>
  <div class="ebenen">
    <p>{{ task.situation }}</p>
    <p class="aeusserung">„{{ task.aeusserung }}“</p>
    <div class="spalten">
      <fieldset>
        <legend>Sachebene: Worum geht es?</legend>
        <label v-for="index in task.sacheZeigen" :key="index" :class="{ an: sache === index }">
          <input type="radio" :name="`${id}-s`" :checked="sache === index" @change="choose('sache', index)" />
          <span>{{ task.sache[index]?.text }}</span>
        </label>
      </fieldset>
      <fieldset>
        <legend>Beziehungsebene: Wie stehen die beiden zueinander?</legend>
        <label v-for="index in task.beziehungZeigen" :key="index" :class="{ an: beziehung === index }">
          <input type="radio" :name="`${id}-b`" :checked="beziehung === index" @change="choose('beziehung', index)" />
          <span>{{ task.beziehung[index]?.text }}</span>
        </label>
      </fieldset>
    </div>
  </div>
</template>

<style scoped>
.aeusserung {
  font-size: 1.2em;
  font-weight: 600;
}
.spalten {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: 1fr;
}
fieldset {
  min-width: 0;
  margin: 0;
  border: 1px solid var(--page-border);
  border-radius: 0.75rem;
  padding: 0.5rem;
}
label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  margin-top: 0.5rem;
  padding: 0.25rem 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}
label.an {
  border-width: 2px;
  border-color: var(--page-accent);
}
@media (min-width: 48rem) {
  .spalten {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
