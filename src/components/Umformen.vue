<script setup lang="ts">
// Rewriting a sentence in the other style. Logic in Umformen.ts.
import { computed, ref, useId } from "vue";
import { generate, asText, type Answer } from "./Umformen.ts";

const props = defineProps<{
  /** @verbatim */
  art: "auswahl" | "karten";
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined]; reset: [] }>();

const id = useId();
const task = computed(() => generate(props.seed, props));
const chosen = ref<number>();
const laid = ref<number[]>([]);

function choose(index: number): void {
  chosen.value = index;
  emit("answer", index);
}
function lay(index: number): void {
  laid.value = [...laid.value, index];
  emit("answer", laid.value.length === task.value.cards.length ? [...laid.value] : undefined);
}
function clear(): void {
  laid.value = [];
  emit("answer", undefined);
  emit("reset");
}
</script>

<template>
  <div class="umformen">
    <p>Forme in den {{ task.target === "nominal" ? "Nominalstil" : "Verbalstil" }} um:</p>
    <p class="satz">„{{ task.given }}“</p>
    <fieldset v-if="art === 'auswahl'">
      <legend>Welche Umformung stimmt?</legend>
      <label v-for="index in task.zeigen" :key="index" :class="{ an: chosen === index }">
        <input type="radio" :name="id" :checked="chosen === index" @change="choose(index)" />
        <span>{{ task.options[index]?.text }}</span>
      </label>
    </fieldset>
    <template v-else>
      <p>Tippe die Karten in der richtigen Reihenfolge an.</p>
      <div class="karten">
        <button
          v-for="index in task.zeigen"
          :key="index"
          type="button"
          :disabled="laid.includes(index)"
          @click="lay(index)"
        >
          {{ task.cards[index] }}
        </button>
      </div>
      <p aria-live="polite">Dein Satz: {{ laid.length ? asText(laid, task) : "–" }}</p>
      <div class="karten">
        <button type="button" @click="clear">Zurücksetzen</button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.satz {
  font-size: 1.1em;
  font-weight: 600;
}
fieldset {
  min-width: 0;
  border: 0;
  margin: 0;
  padding: 0;
}
label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  margin-top: 0.5rem;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}
label.an {
  border-width: 2px;
  border-color: var(--page-accent);
}
.karten {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.karten button {
  min-height: 44px;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
}
.karten button:disabled {
  color: var(--page-muted);
  border-style: dashed;
}
</style>
