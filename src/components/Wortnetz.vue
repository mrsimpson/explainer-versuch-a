<script setup lang="ts">
// A word net: the core word with candidates around it, or its profile card. Logic in Wortnetz.ts.
import { computed, ref, useId } from "vue";
import { generate, probe, ursachen, VERBINDUNGEN, WERTUNGEN, type Answer, type Eintrag } from "./Wortnetz.ts";

const props = defineProps<{
  modus: "verbinden" | "steckbrief";
  eintraege: Eintrag[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const id = useId();
const task = computed(() => generate(props.seed, props));
const links = ref<string[]>((task.value.kandidaten ?? []).map(() => ""));
const ursache = ref("");
const wertung = ref("");

function send(): void {
  if (props.modus === "verbinden")
    emit("answer", links.value.every(Boolean) ? { verbindungen: [...links.value] } : undefined);
  else {
    const full = (!task.value.ursache || ursache.value) && (!task.value.wertung || wertung.value);
    emit(
      "answer",
      full
        ? {
            ...(task.value.ursache ? { ursache: ursache.value } : {}),
            ...(task.value.wertung ? { wertung: wertung.value } : {}),
          }
        : undefined,
    );
  }
}
</script>

<template>
  <div class="wortnetz">
    <template v-if="modus === 'verbinden'">
      <p v-if="task.satz">Im Satz: „{{ task.satz }}“</p>
      <div class="netz">
        <p class="kern">{{ task.wort }}</p>
        <label v-for="(kandidat, index) in task.kandidaten" :key="kandidat.text" class="knoten">
          <span>{{ kandidat.text }}</span>
          <select
            v-model="links[index]"
            :aria-label="`Verbindung von ${kandidat.text} mit ${task.wort}`"
            @change="send"
          >
            <option value="">Verbindung wählen …</option>
            <option v-for="name in VERBINDUNGEN" :key="name" :value="name">{{ name }}</option>
          </select>
        </label>
      </div>
      <details>
        <summary>Die Proben</summary>
        <ul>
          <li v-for="name in VERBINDUNGEN" :key="name">
            <strong>{{ name }}:</strong> {{ probe(name, task.wort) }}
          </li>
        </ul>
      </details>
    </template>

    <template v-else>
      <p class="kern">{{ task.wort }}</p>
      <p v-if="task.satz">Im Satz: „{{ task.satz }}“</p>
      <p v-if="task.herkunft"><strong>Herkunft:</strong> {{ task.herkunft }}</p>
      <ol v-if="task.zeit" class="zeit" aria-label="Zeitleiste">
        <li v-for="station in task.zeit" :key="station.wann">
          <strong>{{ station.wann }}:</strong> {{ station.was }}
        </li>
      </ol>
      <div class="felder">
        <label v-if="task.ursache" :for="`${id}-u`">
          <span>Ursache</span>
          <select :id="`${id}-u`" v-model="ursache" @change="send">
            <option value="">wählen …</option>
            <option v-for="name in ursachen(props.eintraege)" :key="name" :value="name">{{ name }}</option>
          </select>
        </label>
        <label v-if="task.wertung" :for="`${id}-w`">
          <span>Wertung</span>
          <select :id="`${id}-w`" v-model="wertung" @change="send">
            <option value="">wählen …</option>
            <option v-for="name in WERTUNGEN" :key="name" :value="name">{{ name }}</option>
          </select>
        </label>
      </div>
    </template>
  </div>
</template>

<style scoped>
.netz {
  display: grid;
  gap: 0.5rem;
  grid-template-columns: 1fr;
}
.kern {
  justify-self: center;
  align-self: center;
  margin: 0.25rem 0;
  padding: 0.5rem 1.25rem;
  border: 3px solid var(--page-accent);
  border-radius: 2rem;
  font-weight: 700;
  font-size: 1.2em;
  width: fit-content;
}
.knoten,
.felder label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.75rem;
  background: var(--page-surface);
}
select {
  min-height: 44px;
  max-width: 100%;
  background: var(--page-background);
  color: var(--page-text);
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  font: inherit;
}
.felder {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.felder label {
  flex: 1 1 14rem;
}
.zeit {
  list-style: none;
  padding-left: 0.75rem;
  border-left: 3px solid var(--page-accent);
}
@media (min-width: 48rem) {
  .netz {
    grid-template-columns: repeat(3, 1fr);
  }
  .netz .kern {
    grid-column: 2;
    grid-row: 1 / span 2;
  }
}
</style>
