<script lang="ts">
    import Typewriter from "$lib/components/Typewriter.svelte";
    import { onMount } from "svelte";
    import { type Contibution, loadActivity, getActivity } from "$lib/stores/activity.svelte";

    const coolStuff = {
        languages: [
            { name: "Zig", desc: "quite comfortable while being actually low level!! (unlike shitty, ahem, rust..)", url: "https://ziglang.org/" },
            { name: "Go", desc: "Good performance for and ease of use!", url: "https://go.dev/" },
            { name: "Crystal", desc: "I love the name :3", url: "https://crystal-lang.org/" },
            { name: "Typescript", desc: "lowk my mommy", url: "https://www.typescriptlang.org/" },
        ],
        technologies: [
            { name: "Svelte", desc: "Sexiest Framework of all time", url: "https://svelte.dev/" },
            { name: "Actix", desc: "Quite magical but.. it's magical!", url: "https://actix.rs/" },
            { name: "Elysia", desc: "Same as above, ya lmagic!!!", url: "https://elysiajs.com/" },
            { name: "Capacitor", desc: "Aura, until you learn java (don't)", url: "https://capacitorjs.com/" },
            { name: "OpenGL", desc: "Cool stuff", url: "https://www.opengl.org/" },
            { name: "Raylib", desc: "simpler cool stuff", url: "https://www.raylib.com/" },
        ],
        tools: [
            { name: "nvim", desc: "awesome editor", url: "https://neovim.io/" },
            { name: "aerc", desc: "Who uses gmail nowadays?", url: "https://aerc-mail.org/" },
            { name: "tmux", desc: "terminal os?", url: "https://github.com/tmux/tmux" },
            { name: "opencode", desc: "ya lvibe coder!", url: "https://opencode.ai/" },
            { name: "fish", desc: "peak shell", url: "https://fishshell.com/" },
        ],
    };


    let activity = $state<Contibution[]>([]);
    let showMore = $state(false);

    const relativeTime = (date: string) => {
        const seconds = Math.floor(
            (new Date(date).getTime() - Date.now()) / 1000
        );

        const units = [
            ["year", 31536000],
            ["month", 2592000],
            ["week", 604800],
            ["day", 86400],
            ["hour", 3600],
            ["minute", 60]
        ] as const;

        for (const [unit, value] of units) {
            const amount = Math.round(seconds / value);

            if (Math.abs(amount) >= 1)
                return new Intl.RelativeTimeFormat("en", {
                    numeric: "auto"
                }).format(amount, unit);
        }

        return "just now";
    };

    onMount(async () => {
        await loadActivity();
        activity = getActivity();
    });
</script>

<h1 class="before-deco"><Typewriter text="Kuru Kuru!" /></h1>
<article class="before-deco">
    <p>
        Hi! I'm <b>Yuki</b>, I make stuff from time to time and I'm kinda <a href="https://osu.ppy.sh" target="_blank">osu</a> addict, Nice to have you here!
    </p>
    <p>
        I should rewrite this at some point.
    </p>
    <p>
        I love low level stuff and I'm always happy to see the entire tech community burn due to bad engineers and bad decisions!
    </p>
</article>

<article class="sub before-deco">
    <h2 class="list-element">recent activity:</h2>

    <section class="md:ml-4 my-3 divide-y divide-current/10">
        {#each activity.slice(0, showMore? undefined : Math.min(5, activity.length)) as contrib}
            <div class="py-3 flex gap-3">
                {#if contrib.avatar}
                    <img
                        src={contrib.avatar}
                        alt=""
                        class="w-7 h-7 rounded-md object-cover shrink-0"
                    />
                {:else}
                    <div class="w-7 h-7 rounded-md bg-current/10 shrink-0"></div>
                {/if}

                <div class="min-w-0 flex-1">
                    <div class="text-base! leading-6">
                        {#if contrib.authorUrl}
                            <a href={contrib.authorUrl} target="_blank" rel="noopener noreferrer"
                                class="underline">
                                {contrib.author}
                            </a>
                        {:else}
                            <span>{contrib.author}</span>
                        {/if}

                        <span>contribted to</span>

                        <a href={contrib.repoUrl} target="_blank" rel="noopener noreferrer"
                            class="underline">
                            {contrib.repo}
                        </a>

                        <span class="opacity-70">
                            {relativeTime(contrib.commits[contrib.commits.length - 1].date)}
                        </span>
                    </div>

                    <ul>
                        {#each contrib.commits.slice(0, 5) as commit}
                            <li class="py-0.5">
                                <div class="mt-1 flex items-start gap-2">
                                    <span class="text-[10px] font-mono! rounded px-2 py-1 bg-current/10 shrink-0">
                                        {commit.hash}
                                    </span>

                                    <a
                                        href={commit.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="text-base underline min-w-0 wrap-break-words"
                                    >
                                        {commit.message}
                                    </a>
                                </div>

                                {#if commit.description}
                                    <p class="text-sm! opacity-70 mt-1 whitespace-pre-wrap wrap-break-words">
                                        {commit.description}
                                    </p>
                                {/if}
                            </li>
                        {/each}
                    </ul>
                </div>
            </div>
        {/each}
    </section>
    <button class="w-full text-center md:text-left underline md:ml-8 mb-2 block" onclick={() => showMore = !showMore}>Show { showMore? "Less" : "More" }</button>
</article>

<article class="sub before-deco">
    <h2 class="list-element">things I like:</h2>

    <section class="skills md:ml-8 my-2">
        {#each Object.entries(coolStuff) as [category, items]}
            <ul class="flex-1">
                <h3>{category}:</h3>
                {#each items as item}
                    <li class="list-element ml-2 text-base">
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                            <b>{item.name}:</b>
                        </a>
                        {#if item.desc}
                            <span>{item.desc}.</span>
                        {/if}
                    </li>
                {/each}
            </ul>
        {/each}
    </section>
</article>

<article class="sub before-deco">
    <h2 class="list-element">About this website:</h2>
    <p>
        I made this website in order to have a better way to express myself and write random stuff as well as having a nice place to present my projects if I make any.
    </p>
    <p>
        the design was insipred by nier automata's ui theme as well as this <a href="https://www.platinumgames.com/official-blog/article/9624" target="_blank">DevBlog</a> by the main ui/ux designer of the game.
    </p>
</article>

<article class="sub before-deco">
    <h2 class="list-element">Special Thanks to:</h2>
    <ul class="ml-4 md:ml-10 my-2">
        <li class="list-element"><a href="https://www.instagram.com/delta_equalled_13/" target="_blank">Kuro:</a> for having a high biomass</li>
        <li class="list-element"><a href="https://www.instagram.com/_au.m7/" target="_blank">qwerty:</a> idk he's funny</li>
    </ul>
</article>

<article class="sub before-deco">
    <h2 class="list-element">Contact:</h2>
    <p class="md:ml-10 block">I'm not available all the time but you can reach out for me on the <a href="/bunker">Bunker</a></p>
</article>

<style>
.skills ul {
    min-width: fit-content;
    margin-bottom: 15px;
}
</style>
