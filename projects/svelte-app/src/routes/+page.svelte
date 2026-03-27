<h1>I guess we are starting something new...</h1>
<h2>Full name: {name} {surname}</h2>
<button onclick={() => count += 1}>
	clicks: {count}
</button>

<form>
	<label for=name>Name</label>
	<input id=name bind:value={name}>
	<label for=surname>Surname</label>
	<input id=surname bind:value={surname}>
	<br>
	<br>
    <button onclick={() => {names.push({id: count, name: name, surname: surname}); count += 1}}>
    Create
    </button>

    <button onclick={() => console.log(names)}>
    log to console
    </button>

    <div onload='load_maps' />

</form>

<h1>Total entries {count} </h1>
{#each names as name}
	<p>{name.id}: {name.name} {name.surname}</p>
	<p>{name.id}: {name.name} {name.surname}</p>
{:else}
    <p>No entries</p>
{/each}
