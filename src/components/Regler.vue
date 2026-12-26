<script setup lang="ts">
// A scale between two poles with five steps: the input of a task, its logic in Regler.ts.
import { computed, ref } from "vue";
import { generate, type Answer, type Aufgabe, type Aussage } from "./Regler.ts";

const props = defineProps<{
  modus: "einordnen" | "fassung" | "reihe";
  /** The name of the left pole. */
  links: string;
  /** The name of the right pole. */
  rechts: string;
  /** The names of the five steps, from left to right. */
  stufen: string[];
  aufgaben?: Aufgabe[];
  /** @verbatim */
  bauplan?: "stil" | "einfluss";
  aussagen?: Aussage[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer] }>();

const task = computed(() => generate(props.seed, props));
const chosen = ref<number>();
const list = ref<number[]>([...task.value.zeigen]);

function choose(value: number): void {
  chosen.value = value;
  emit("answer", value);
}
function move(place: number, by: number): void {
  const next = [...list.value];
  const [item] = next.splice(place, 1);
  if (item === undefined) return;
  next.splice(place + by, 0, item);
  list.value = next;
  emit("answer", next);
}
</script>

<template>
  <div class="regler">
    <div class="regler-pole" aria-hidden="true">
      <span>◀ {{ links }}</span>
      <span>{{ rechts }} ▶</span>
    </div>
    <div class="regler-leiste" aria-hidden="true"></div>

    <fieldset v-if="task.modus === 'einordnen'">
      <legend>Auf welche Stufe gehört diese Äußerung zwischen „{{ links }}“ und „{{ rechts }}“?</legend>
      <p class="regler-aeusserung">„{{ task.text }}“</p>
      <div class="regler-stufen">
        <label v-for="(name, index) in stufen" :key="index" :class="{ an: chosen === index + 1 }">
          <input
            type="radio"
            :name="`regler-${seed}-${modus}-${links}`"
            :checked="chosen === index + 1"
            @change="choose(index + 1)"
          />
          <span>{{ index + 1 }}. {{ name }}</span>
        </label>
      </div>
    </fieldset>

    <fieldset v-else-if="task.modus === 'fassung'">
      <legend>
        {{ task.text }} Welche Fassung gehört auf Stufe {{ task.stufen[0] }} ({{ stufen[(task.stufen[0] ?? 1) - 1] }})?
      </legend>
      <div class="regler-fassungen">
        <label v-for="index in task.zeigen" :key="index" :class="{ an: chosen === index }">
          <input type="radio" :name="`fassung-${seed}-${links}`" :checked="chosen === index" @change="choose(index)" />
          <span>{{ task.fassungen[index]?.text }}</span>
        </label>
      </div>
    </fieldset>

    <div v-else>
      <p>{{ task.text }} Ordne von „{{ links }}“ (oben) nach „{{ rechts }}“ (unten).</p>
      <ol class="regler-reihe">
        <li v-for="(index, place) in list" :key="index">
          <span>{{ task.fassungen[index]?.text }}</span>
          <span class="regler-knoepfe">
            <button
              type="button"
              :disabled="place === 0"
              :aria-label="`Nach oben: ${task.fassungen[index]?.text}`"
              @click="move(place, -1)"
            >
              ↑
            </button>
            <button
              type="button"
              :disabled="place === list.length - 1"
              :aria-label="`Nach unten: ${task.fassungen[index]?.text}`"
              @click="move(place, 1)"
            >
              ↓
            </button>
          </span>
        </li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.regler fieldset {
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
}
.regler-pole {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-weight: 600;
}
.regler-pole span:last-child {
  text-align: right;
}
.regler-leiste {
  height: 0.5rem;
  margin: 0.25rem 0 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  background: linear-gradient(90deg, var(--page-surface), var(--page-accent));
}
.regler-aeusserung {
  font-size: 1.1em;
}
.regler-stufen,
.regler-fassungen {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.regler label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  cursor: pointer;
}
.regler label.an {
  border-color: var(--page-accent);
  border-width: 2px;
}
@media (min-width: 48rem) {
  .regler-stufen {
    flex-direction: row;
  }
  .regler-stufen label {
    flex: 1;
    flex-direction: column;
    text-align: center;
    padding: 0.5rem 0.25rem;
  }
}
.regler-reihe {
  padding-left: 1.25rem;
}
.regler-reihe li {
  margin-bottom: 0.5rem;
}
.regler-reihe li > span:first-child {
  display: block;
}
.regler-knoepfe {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.25rem;
}
.regler-knoepfe button {
  min-width: 44px;
  min-height: 44px;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
}
.regler-knoepfe button:disabled {
  color: var(--page-muted);
}
</style>
