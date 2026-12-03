// docs.js - the content of every documentation page (script.js just displays it).
//
// A page:
//   key: {
//     back: "learn",                        // where the Back button goes: "learn" or "home"
//     download: "Assets/Downloads/X.rbxm",  // optional: Download button at the very top (addons)
//     title: L("English", "Français"),
//     intro: L("English", "Français"),      // can contain HTML like <code>...</code>
//     sections: [ ... ],                    // one per function; they also become the left-side buttons
//   }
//
// A section (one function):
//   {
//     id: "create",                         // unique inside the page (used by the left-side button)
//     nav: L("Create", "Créer"),            // text of the left-side button (a plain string works too)
//     group: L("Title", "Titre"),           // optional: starts a new group in the left-side list
//     h: L("Create a hitbox", "Créer une hitbox"),
//     sig: "UsagiAPI.Hitbox.new(HitboxConfigs)",            // optional: how it's called
//     p: L("Description", "Description"),                   // can contain HTML like <code>...</code>
//     note: L("Extra info", "Infos en plus"),               // optional
//     params: [ P("name", "type", "EN text", "FR text") ],  // optional
//     returns: R("type", "EN text", "FR text"),             // optional
//     code: `-- example`,                                   // optional
//   }

const L = (en, fr) => ({ en, fr });
const P = (name, type, en, fr) => ({ name, type, d: L(en, fr) });
const R = (type, en, fr) => ({ type, d: L(en, fr) });

// A page that's still being written
function stub(titleEn, titleFr, back, extra = {}) {
  return {
    back,
    title: L(titleEn, titleFr),
    intro: L("Documentation for " + titleEn + ".", "Documentation pour " + titleFr + "."),
    sections: [
      {
        h: L("Coming soon", "Bientôt disponible"),
        p: L("This page is still being written.", "Cette page est encore en cours de rédaction."),
      },
    ],
    ...extra,
  };
}

const DOCS = {
  // =====================================================================
  // HITBOX
  // =====================================================================
  hitbox: {
    back: "learn",
    title: L("Hitbox", "Hitbox"),
    intro: L(
      "Hitboxes detect characters and parts inside a box. Create one with <code>UsagiAPI.Hitbox.new()</code>, then start it.",
      "Les hitboxes détectent les personnages et les parties dans une boîte. Créez-en une avec <code>UsagiAPI.Hitbox.new()</code>, puis démarrez-la."
    ),
    sections: [
      {
        id: "create",
        nav: L("Create", "Créer"),
        h: L("Create a hitbox", "Créer une hitbox"),
        sig: "UsagiAPI.Hitbox.new(HitboxConfigs)",
        p: L(
          "Creates a new hitbox. Nothing is detected until you call <code>:Start()</code>. The hitbox also has a <code>Running</code> property (true while it is casting) and a <code>Targets</code> list with everything it has hit so far.",
          "Crée une nouvelle hitbox. Rien n'est détecté tant que vous n'appelez pas <code>:Start()</code>. La hitbox possède aussi une propriété <code>Running</code> (vraie pendant la détection) et une liste <code>Targets</code> avec tout ce qu'elle a touché jusqu'ici."
        ),
        params: [
          P("HitboxConfigs.Size", "Vector3", "The hitbox's size.", "La taille de la hitbox."),
          P("HitboxConfigs.CFrame", "CFrame", "The hitbox's CFrame (position and rotation).", "Le CFrame de la hitbox (position et rotation)."),
          P("HitboxConfigs.ignoreList", "{Instance}?", "Instances to ignore.", "Instances à ignorer."),
          P("HitboxConfigs.DoVisualize", "boolean?", "Shows a red box where the hitbox is. Client side only. Defaults to false.", "Affiche une boîte rouge à l'endroit de la hitbox. Côté client uniquement. Faux par défaut."),
          P("HitboxConfigs.Target", "string?", "What can be hit: 'Humanoid' (characters only), 'BasePart' (parts only) or 'All' (characters, else parts). Defaults to 'All'.", "Ce qui peut être touché : 'Humanoid' (personnages uniquement), 'BasePart' (parties uniquement) ou 'All' (personnages, sinon parties). 'All' par défaut."),
        ],
        returns: R("HitboxAPI", "The new hitbox.", "La nouvelle hitbox."),
        code: `local Hitbox = UsagiAPI.Hitbox.new({
	Size = Vector3.new(1,1,1), -- hitbox's size
	CFrame = CFrame.new(), -- hitbox's CFrame
	ignoreList = {}, -- parts to ignore
	DoVisualize = false, -- visualize the hitbox (client side only)
	Target = "Humanoid", -- "Humanoid" (characters only), "BasePart" (parts only), "All" (characters, else parts)
})`,
      },
      {
        id: "setsize",
        nav: "SetSize",
        h: L("Set the size", "Changer la taille"),
        sig: "Hitbox:SetSize(newSize)",
        p: L(
          "Changes the hitbox's size. It also works while the hitbox is running.",
          "Change la taille de la hitbox. Fonctionne aussi pendant que la hitbox est active."
        ),
        params: [P("newSize", "Vector3", "The new size.", "La nouvelle taille.")],
        code: `Hitbox:SetSize(Vector3.new(4,4,4)) -- set the hitbox's size to 4x4x4`,
      },
      {
        id: "setcframe",
        nav: "SetCFrame",
        h: L("Set the CFrame", "Changer le CFrame"),
        sig: "Hitbox:SetCFrame(newCFrame)",
        p: L(
          "Changes the hitbox's CFrame, which moves it. It also works while the hitbox is running.",
          "Change le CFrame de la hitbox, ce qui la déplace. Fonctionne aussi pendant que la hitbox est active."
        ),
        params: [P("newCFrame", "CFrame", "The new CFrame.", "Le nouveau CFrame.")],
        code: `Hitbox:SetCFrame(CFrame.new(0,0,-10)) -- set the hitbox's cframe to CFrame.new(0,0,-10)`,
      },
      {
        id: "start",
        nav: "Start",
        h: L("Start the hitbox", "Démarrer la hitbox"),
        sig: "Hitbox:Start(func, lifeTime)",
        p: L(
          "Starts the hitbox: it checks for targets right away and then every frame. Each target is only hit once per hitbox. Calling <code>:Start()</code> again (for example after <code>:Pause()</code>) resumes it and never creates a second loop.",
          "Démarre la hitbox : elle cherche des cibles tout de suite, puis à chaque frame. Chaque cible n'est touchée qu'une seule fois par hitbox. Appeler <code>:Start()</code> de nouveau (par exemple après <code>:Pause()</code>) la reprend sans créer de seconde boucle."
        ),
        note: L(
          "In 'BasePart' mode, anything inside <code>workspace.Entities</code> is ignored, so you can keep your humanoids there.",
          "En mode 'BasePart', tout ce qui se trouve dans <code>workspace.Entities</code> est ignoré, vous pouvez donc y mettre vos humanoïdes."
        ),
        params: [
          P("func", "(hit: Instance) -> ()", "Called once for every new target. It receives the character Model or the part, depending on Target.", "Appelée une fois pour chaque nouvelle cible. Elle reçoit le Model du personnage ou la partie, selon Target."),
          P("lifeTime", "number?", "If given, the hitbox is destroyed after this many seconds.", "Si fourni, la hitbox est détruite après ce nombre de secondes."),
        ],
        code: `Hitbox:Start(function(Hit)
	print(Hit.Name)
end, 0.5) -- cast the hitbox for 0.5 seconds.`,
      },
      {
        id: "pause",
        nav: "Pause",
        h: L("Pause the hitbox", "Mettre la hitbox en pause"),
        sig: "Hitbox:Pause()",
        p: L(
          "Pauses the hitbox. The <code>Targets</code> list is kept (it isn't reset), and you can resume with <code>:Start()</code>.",
          "Met la hitbox en pause. La liste <code>Targets</code> est conservée (elle n'est pas réinitialisée) et vous pouvez reprendre avec <code>:Start()</code>."
        ),
        code: `Hitbox:Start(Hitfunc) -- Start
task.wait(.2)
Hitbox:Pause() -- Pause
task.wait(.2)
Hitbox:Start(Hitfunc) -- Resume`,
      },
      {
        id: "destroy",
        nav: "Destroy",
        h: L("Destroy the hitbox", "Détruire la hitbox"),
        sig: "Hitbox:Destroy()",
        p: L(
          "Stops the hitbox, removes its visual and clears the object. Don't use the hitbox after this.",
          "Arrête la hitbox, retire son visuel et vide l'objet. N'utilisez plus la hitbox après cela."
        ),
        code: `Hitbox:Destroy()`,
      },
    ],
  },

  // =====================================================================
  // COOKIES (server only)
  // =====================================================================
  cookies: {
    back: "learn",
    title: L("Cookies", "Cookies"),
    intro: L(
      "Cookies are a simple wrapper around DataStores for saving data. <b>Server only.</b>",
      "Les cookies sont une enveloppe simple autour des DataStores pour sauvegarder des données. <b>Serveur uniquement.</b>"
    ),
    sections: [
      {
        id: "create",
        nav: L("Create", "Créer"),
        h: L("Create a cookie", "Créer un cookie"),
        sig: "UsagiAPI.Cookies.new(Name, Scope)",
        p: L(
          "Creates a cookie (a DataStore). If a cookie with the same name and scope already exists, that one is returned instead.",
          "Crée un cookie (un DataStore). Si un cookie avec le même nom et la même portée existe déjà, celui-ci est retourné à la place."
        ),
        note: L(
          "Requests that fail are retried up to 5 times (waiting 1s, 2s, 3s...) before giving up. Tables are saved as JSON and decoded for you when you read them.",
          "Les requêtes qui échouent sont retentées jusqu'à 5 fois (en attendant 1s, 2s, 3s...) avant d'abandonner. Les tables sont sauvegardées en JSON et décodées automatiquement à la lecture."
        ),
        params: [
          P("Name", "string", "The DataStore's name.", "Le nom du DataStore."),
          P("Scope", "string?", "The DataStore's scope. Defaults to 'Global'.", "La portée du DataStore. 'Global' par défaut."),
        ],
        returns: R("CookiesAPI", "The cookie.", "Le cookie."),
        code: `local Cookies = UsagiAPI.Cookies.new("PlayerData")`,
      },
      {
        id: "getdatastore",
        nav: "GetDataStore",
        h: L("Get a cookie", "Récupérer un cookie"),
        sig: "UsagiAPI.Cookies.GetDataStore(Name, Scope)",
        p: L(
          "Gets an existing cookie by name and scope, and creates it if it doesn't exist yet.",
          "Récupère un cookie existant par nom et portée, et le crée s'il n'existe pas encore."
        ),
        params: [
          P("Name", "string", "The DataStore's name.", "Le nom du DataStore."),
          P("Scope", "string?", "The DataStore's scope. Defaults to 'Global'.", "La portée du DataStore. 'Global' par défaut."),
        ],
        returns: R("CookiesAPI", "The cookie.", "Le cookie."),
        code: `local Cookies = UsagiAPI.Cookies.GetDataStore("PlayerData")`,
      },
      {
        id: "getasync",
        nav: "GetAsync",
        h: L("Get a value", "Lire une valeur"),
        sig: "Cookies:GetAsync(key, DataStoreGetOptions)",
        p: L(
          "Loads the value saved under a key. Tables are decoded for you.",
          "Charge la valeur sauvegardée sous une clé. Les tables sont décodées pour vous."
        ),
        params: [
          P("key", "string", "The key to load.", "La clé à charger."),
          P("DataStoreGetOptions", "DataStoreGetOptions?", "Optional Roblox get options.", "Options de lecture Roblox (facultatif)."),
        ],
        returns: R("any", "The stored value, or nil if the key doesn't exist or loading failed.", "La valeur sauvegardée, ou nil si la clé n'existe pas ou si le chargement a échoué."),
        code: `local data = Cookies:GetAsync("Player_123") -- nil if nothing is saved yet`,
      },
      {
        id: "setasync",
        nav: "SetAsync",
        h: L("Save a value", "Sauvegarder une valeur"),
        sig: "Cookies:SetAsync(key, newValue, userIds, DataStoreSetOptions)",
        p: L(
          "Saves a value under a key. Tables are saved as JSON.",
          "Sauvegarde une valeur sous une clé. Les tables sont sauvegardées en JSON."
        ),
        params: [
          P("key", "string", "The key to save under.", "La clé sous laquelle sauvegarder."),
          P("newValue", "any", "The value to save. It can't be nil.", "La valeur à sauvegarder. Elle ne peut pas être nil."),
          P("userIds", "{any}?", "Optional list of user ids linked to the key.", "Liste facultative d'ids d'utilisateurs liés à la clé."),
          P("DataStoreSetOptions", "DataStoreSetOptions?", "Optional Roblox set options.", "Options d'écriture Roblox (facultatif)."),
        ],
        returns: R("boolean", "true if it was saved.", "true si la valeur a été sauvegardée."),
        code: `local saved = Cookies:SetAsync("Player_123", {Coins = 50, Level = 2})`,
      },
      {
        id: "wipeasync",
        nav: "WipeAsync",
        h: L("Remove a key", "Supprimer une clé"),
        sig: "Cookies:WipeAsync(key)",
        p: L(
          "Removes a key and its value.",
          "Supprime une clé et sa valeur."
        ),
        params: [P("key", "string", "The key to remove.", "La clé à supprimer.")],
        returns: R("boolean", "true if it was removed.", "true si la clé a été supprimée."),
        code: `Cookies:WipeAsync("Player_123")`,
      },
      {
        id: "batchgetdata",
        nav: "BatchGetData",
        h: L("Get many values at once", "Lire plusieurs valeurs d'un coup"),
        sig: "Cookies:BatchGetData(keys)",
        p: L(
          "Loads several keys at the same time (in parallel) and waits until they are all done.",
          "Charge plusieurs clés en même temps (en parallèle) et attend qu'elles soient toutes terminées."
        ),
        params: [P("keys", "{string}", "The keys to load.", "Les clés à charger.")],
        returns: R("{[string]: any}", "A table of key to value. Keys that don't exist are left out.", "Une table clé vers valeur. Les clés qui n'existent pas sont omises."),
        code: `local data = Cookies:BatchGetData({"Player_1", "Player_2"})
print(data["Player_1"])`,
      },
      {
        id: "updateasync",
        nav: "UpdateAsync",
        h: L("Update a value", "Mettre à jour une valeur"),
        sig: "Cookies:UpdateAsync(key, transformFunction)",
        p: L(
          "Changes a value safely using a function: it receives the current value (tables are decoded) and returns the new one. Return nil to cancel the update.",
          "Modifie une valeur en toute sécurité avec une fonction : elle reçoit la valeur actuelle (les tables sont décodées) et retourne la nouvelle. Retournez nil pour annuler la mise à jour."
        ),
        params: [
          P("key", "string", "The key to update.", "La clé à mettre à jour."),
          P("transformFunction", "(any, DataStoreKeyInfo?) -> ...any", "Gets the old value and returns the new value.", "Reçoit l'ancienne valeur et retourne la nouvelle."),
        ],
        returns: R("any", "The new stored value, or nil if it failed or was cancelled.", "La nouvelle valeur sauvegardée, ou nil en cas d'échec ou d'annulation."),
        code: `Cookies:UpdateAsync("Player_123", function(old)
	old = old or {Coins = 0}
	old.Coins += 10
	return old
end)`,
      },
      {
        id: "incrementasync",
        nav: "IncrementAsync",
        h: L("Increment a number", "Incrémenter un nombre"),
        sig: "Cookies:IncrementAsync(key, delta, userids, DataStoreIncrementOptions)",
        p: L(
          "Adds a number to the value saved under a key.",
          "Ajoute un nombre à la valeur sauvegardée sous une clé."
        ),
        params: [
          P("key", "string", "The key to increment.", "La clé à incrémenter."),
          P("delta", "number?", "How much to add. Defaults to 1.", "Combien ajouter. 1 par défaut."),
          P("userids", "{any}?", "Optional list of user ids linked to the key.", "Liste facultative d'ids d'utilisateurs liés à la clé."),
          P("DataStoreIncrementOptions", "DataStoreIncrementOptions?", "Optional Roblox increment options.", "Options d'incrémentation Roblox (facultatif)."),
        ],
        returns: R("number?", "The new value, or nil if it failed.", "La nouvelle valeur, ou nil en cas d'échec."),
        code: `local wins = Cookies:IncrementAsync("Wins") -- adds 1
local coins = Cookies:IncrementAsync("Coins", 25) -- adds 25`,
      },
      {
        id: "listkeysasync",
        nav: "ListKeysAsync",
        h: L("List keys", "Lister les clés"),
        sig: "Cookies:ListKeysAsync(prefix, pageSize, cursor, excludeDeleted)",
        p: L(
          "Lists the keys of the cookie, one page at a time.",
          "Liste les clés du cookie, une page à la fois."
        ),
        params: [
          P("prefix", "string?", "Only list keys that start with this.", "Liste uniquement les clés qui commencent par ceci."),
          P("pageSize", "number?", "Keys per page. Defaults to 100.", "Clés par page. 100 par défaut."),
          P("cursor", "string?", "Cursor to continue from a previous page.", "Curseur pour continuer depuis une page précédente."),
          P("excludeDeleted", "boolean?", "Leave out deleted keys.", "Exclut les clés supprimées."),
        ],
        returns: R("DataStoreKeyPages?", "The pages, or nil if it failed.", "Les pages, ou nil en cas d'échec."),
        code: `local pages = Cookies:ListKeysAsync("Player_")
if pages then
	for _, keyInfo in pages:GetCurrentPage() do
		print(keyInfo.KeyName)
	end
end`,
      },
      {
        id: "destroy",
        nav: "Destroy",
        h: L("Destroy the cookie", "Détruire le cookie"),
        sig: "Cookies:Destroy()",
        p: L(
          "Removes this cookie from the API's list and clears the object. The data saved in the DataStore is not deleted.",
          "Retire ce cookie de la liste de l'API et vide l'objet. Les données sauvegardées dans le DataStore ne sont pas supprimées."
        ),
        code: `Cookies:Destroy()`,
      },
    ],
  },

  // =====================================================================
  // TAGS
  // =====================================================================
  tags: {
    back: "learn",
    title: L("Tags", "Tags"),
    intro: L(
      "Tags let you add tags to an instance with an optional life time and callbacks (built on CollectionService).",
      "Les tags permettent d'ajouter des tags à une instance avec une durée de vie et des callbacks facultatifs (basé sur CollectionService)."
    ),
    sections: [
      {
        id: "create",
        group: L("Tags handler", "Gestionnaire de tags"),
        nav: L("Create", "Créer"),
        h: L("Create a tags handler", "Créer un gestionnaire de tags"),
        sig: "UsagiAPI.Tags.new(inst)",
        p: L(
          "Creates a tags handler for an instance. If the instance already has one, the existing handler is returned. The handler is cleaned up automatically when the instance is destroyed.",
          "Crée un gestionnaire de tags pour une instance. Si l'instance en a déjà un, le gestionnaire existant est retourné. Le gestionnaire est nettoyé automatiquement quand l'instance est détruite."
        ),
        params: [P("inst", "Instance", "The instance to handle tags for.", "L'instance dont on gère les tags.")],
        returns: R("TagsAPI", "The tags handler.", "Le gestionnaire de tags."),
        code: `local Part = workspace.Part
local PTagsHandler = UsagiAPI.Tags.new(Part)`,
      },
      {
        id: "add",
        nav: "Add",
        h: L("Add a tag", "Ajouter un tag"),
        sig: "TagsHandler:Add(tag, lifeTime, callback, callback2)",
        p: L(
          "Adds a tag to the instance. Adding a tag that already exists with a longer lifeTime extends it.",
          "Ajoute un tag à l'instance. Ajouter un tag existant avec une durée de vie plus longue la prolonge."
        ),
        params: [
          P("tag", "string", "The tag's name.", "Le nom du tag."),
          P("lifeTime", "number?", "Seconds before the tag is removed automatically. Without it, the tag stays.", "Secondes avant que le tag soit retiré automatiquement. Sans cela, le tag reste."),
          P("callback", "(() -> ())?", "Called when the tag is added.", "Appelée quand le tag est ajouté."),
          P("callback2", "(() -> ())?", "Called when the tag is removed.", "Appelée quand le tag est retiré."),
        ],
        code: `local Part = workspace.Part
local PTagsHandler = UsagiAPI.Tags.new(Part)
PTagsHandler:Add("Tag1", 10, function()
	print("Tag1 added")
end, function()
	print("Tag1 removed")
end)`,
      },
      {
        id: "remove",
        nav: "Remove",
        h: L("Remove a tag", "Retirer un tag"),
        sig: "TagsHandler:Remove(tag, timeDelay)",
        p: L(
          "Removes a tag from the instance, right away or after a delay.",
          "Retire un tag de l'instance, tout de suite ou après un délai."
        ),
        params: [
          P("tag", "string", "The tag's name.", "Le nom du tag."),
          P("timeDelay", "number?", "Seconds to wait before removing it.", "Secondes à attendre avant de le retirer."),
        ],
        code: `PTagsHandler:Remove("Tag1")
PTagsHandler:Remove("Tag1", 10) -- remove tag after 10 seconds.`,
      },
      {
        id: "assigncallback",
        nav: "AssignCallback",
        h: L("Assign callbacks to a tag", "Assigner des callbacks à un tag"),
        sig: "TagsHandler:AssignCallback(tag, callback, callback2)",
        p: L(
          "Assigns callbacks to a tag, replacing the previous ones for that tag. They run whenever the tag is added to or removed from the instance.",
          "Assigne des callbacks à un tag, en remplaçant les précédents pour ce tag. Ils s'exécutent chaque fois que le tag est ajouté à l'instance ou retiré de celle-ci."
        ),
        note: L(
          "Also works with an instance instead of a handler: <code>UsagiAPI.Tags.AssignCallback(Part, 'Tag1', ...)</code>.",
          "Fonctionne aussi avec une instance à la place d'un gestionnaire : <code>UsagiAPI.Tags.AssignCallback(Part, 'Tag1', ...)</code>."
        ),
        params: [
          P("tag", "string", "The tag's name.", "Le nom du tag."),
          P("callback", "(() -> ())?", "Called when the tag is added.", "Appelée quand le tag est ajouté."),
          P("callback2", "(() -> ())?", "Called when the tag is removed.", "Appelée quand le tag est retiré."),
        ],
        returns: R("TagsAPI", "The tags handler.", "Le gestionnaire de tags."),
        code: `PTagsHandler:AssignCallback("Tag1", function()
	print("Tag1 is added to the instance.")
end, function()
	print("Tag1 is removed from the instance.")
end)`,
      },
      {
        id: "unassigncallbacks",
        nav: "UnassignCallbacks",
        h: L("Unassign callbacks from a tag", "Retirer les callbacks d'un tag"),
        sig: "TagsHandler:UnassignCallbacks(tag)",
        p: L(
          "Removes the callbacks that were assigned to a tag. Also works with an instance instead of a handler.",
          "Retire les callbacks qui ont été assignés à un tag. Fonctionne aussi avec une instance à la place d'un gestionnaire."
        ),
        params: [P("tag", "string", "The tag's name.", "Le nom du tag.")],
        code: `PTagsHandler:UnassignCallbacks("Tag1")`,
      },
      {
        id: "gettags",
        nav: "GetTags",
        h: L("Get the tags", "Obtenir les tags"),
        sig: "TagsHandler:GetTags()",
        p: L(
          "Returns the tags tracked by the handler with the time they have left. <code>math.huge</code> means the tag has no life time. Also works with an instance instead of a handler.",
          "Retourne les tags suivis par le gestionnaire avec le temps qu'il leur reste. <code>math.huge</code> signifie que le tag n'a pas de durée de vie. Fonctionne aussi avec une instance à la place d'un gestionnaire."
        ),
        returns: R("{[string]: number}", "Tag name to seconds left.", "Nom du tag vers les secondes restantes."),
        code: `PTagsHandler:Add("Tag1", 10)
print(PTagsHandler:GetTags()) -- {Tag1 = 10}`,
      },
      {
        id: "gettaglifetime",
        nav: "GetTagLifeTime",
        h: L("Get a tag's life time", "Obtenir la durée de vie d'un tag"),
        sig: "TagsHandler:GetTagLifeTime(tag)",
        p: L(
          "Returns the time left before the tag is removed. It's 0 if the tag isn't tracked, and <code>math.huge</code> if it has no life time. Also works with an instance instead of a handler.",
          "Retourne le temps restant avant que le tag soit retiré. Vaut 0 si le tag n'est pas suivi, et <code>math.huge</code> s'il n'a pas de durée de vie. Fonctionne aussi avec une instance à la place d'un gestionnaire."
        ),
        params: [P("tag", "string", "The tag's name.", "Le nom du tag.")],
        returns: R("number", "Seconds left.", "Les secondes restantes."),
        code: `PTagsHandler:Add("Tag1", 10)
print(PTagsHandler:GetTagLifeTime("Tag1")) -- 10
print(UsagiAPI.Tags.GetTagLifeTime(Part, "Tag1")) -- also works with an instance`,
      },
      {
        id: "has",
        nav: "Has",
        h: L("Check for a tag", "Vérifier un tag"),
        sig: "TagsHandler:Has(tag)",
        p: L(
          "Checks if the instance has the tag.",
          "Vérifie si l'instance possède le tag."
        ),
        params: [P("tag", "string", "The tag's name.", "Le nom du tag.")],
        returns: R("boolean", "true if the instance has the tag.", "true si l'instance possède le tag."),
        code: `print(PTagsHandler:Has("Tag1")) -- true or false`,
      },
      {
        id: "destroy",
        nav: "Destroy",
        h: L("Destroy the tags handler", "Détruire le gestionnaire de tags"),
        sig: "TagsHandler:Destroy()",
        p: L(
          "Destroys the tags handler. The tags stay on the instance, but their timers and callbacks are stopped.",
          "Détruit le gestionnaire de tags. Les tags restent sur l'instance, mais leurs minuteurs et callbacks sont arrêtés."
        ),
        code: `PTagsHandler:Destroy()`,
      },
      {
        id: "addtag",
        group: L("Shortcuts", "Raccourcis"),
        nav: "AddTag",
        h: L("Add a tag (shortcut)", "Ajouter un tag (raccourci)"),
        sig: "UsagiAPI.AddTag(inst, tag, lifeTime)",
        p: L(
          "Adds a tag to an instance without needing a handler object or callbacks.",
          "Ajoute un tag à une instance sans avoir besoin d'un objet gestionnaire ni de callbacks."
        ),
        params: [
          P("inst", "Instance", "The instance to tag.", "L'instance à taguer."),
          P("tag", "string", "The tag's name.", "Le nom du tag."),
          P("lifeTime", "number?", "Seconds before the tag is removed automatically.", "Secondes avant que le tag soit retiré automatiquement."),
        ],
        code: `UsagiAPI.AddTag(workspace.Part, "Tag1", 10)`,
      },
      {
        id: "removetag",
        nav: "RemoveTag",
        h: L("Remove a tag (shortcut)", "Retirer un tag (raccourci)"),
        sig: "UsagiAPI.RemoveTag(inst, tag, timedelay)",
        p: L(
          "Removes a tag from an instance without needing a handler object.",
          "Retire un tag d'une instance sans avoir besoin d'un objet gestionnaire."
        ),
        params: [
          P("inst", "Instance", "The tagged instance.", "L'instance taguée."),
          P("tag", "string", "The tag's name.", "Le nom du tag."),
          P("timedelay", "number?", "Seconds to wait before removing it.", "Secondes à attendre avant de le retirer."),
        ],
        code: `UsagiAPI.RemoveTag(workspace.Part, "Tag1", 2)`,
      },
      {
        id: "hastag",
        nav: "HasTag",
        h: L("Check for a tag (shortcut)", "Vérifier un tag (raccourci)"),
        sig: "UsagiAPI.HasTag(inst, tag)",
        p: L(
          "Checks if an instance has a tag without needing a handler object.",
          "Vérifie si une instance possède un tag sans avoir besoin d'un objet gestionnaire."
        ),
        params: [
          P("inst", "Instance", "The instance to check.", "L'instance à vérifier."),
          P("tag", "string", "The tag's name.", "Le nom du tag."),
        ],
        returns: R("boolean", "true if the instance has the tag.", "true si l'instance possède le tag."),
        code: `print(UsagiAPI.HasTag(workspace.Part, "Tag1"))`,
      },
    ],
  },

  // =====================================================================
  // SIGNAL
  // =====================================================================
  signal: {
    back: "learn",
    title: L("Signal", "Signal"),
    intro: L(
      "Signals are custom events: connect functions to them, then fire them with any arguments.",
      "Les signaux sont des évènements personnalisés : connectez-y des fonctions, puis déclenchez-les avec les arguments de votre choix."
    ),
    sections: [
      {
        id: "create",
        nav: L("Create", "Créer"),
        h: L("Create a signal", "Créer un signal"),
        sig: "UsagiAPI.Signal.new()",
        p: L("Creates a new signal.", "Crée un nouveau signal."),
        returns: R("SignalAPI", "The new signal.", "Le nouveau signal."),
        code: `local Signal = UsagiAPI.Signal.new()`,
      },
      {
        id: "connect",
        nav: "Connect",
        h: L("Connect to the signal", "Se connecter au signal"),
        sig: "Signal:Connect(Callback)",
        p: L(
          "Connects a function that runs every time the signal is fired.",
          "Connecte une fonction qui s'exécute chaque fois que le signal est déclenché."
        ),
        params: [P("Callback", "(...any) -> ()", "The function to run. It receives the arguments passed to :Fire().", "La fonction à exécuter. Elle reçoit les arguments passés à :Fire().")],
        returns: R("SignalConnection", "The connection. Use it to disconnect.", "La connexion. Utilisez-la pour vous déconnecter."),
        code: `local connection = Signal:Connect(function(msg)
	print(msg)
end)
connection:Disconnect()`,
      },
      {
        id: "once",
        nav: "Once",
        h: L("Connect once", "Se connecter une seule fois"),
        sig: "Signal:Once(Callback)",
        p: L(
          "Connects a function that runs only the next time the signal is fired. It won't be called again after that.",
          "Connecte une fonction qui ne s'exécute que la prochaine fois que le signal est déclenché. Elle ne sera plus appelée ensuite."
        ),
        params: [P("Callback", "(...any) -> ()", "The function to run.", "La fonction à exécuter.")],
        returns: R("SignalConnection", "The connection.", "La connexion."),
        code: `Signal:Once(function(msg)
	print(msg)
end)`,
      },
      {
        id: "wait",
        nav: "Wait",
        h: L("Wait for the signal", "Attendre le signal"),
        sig: "Signal:Wait()",
        p: L(
          "Pauses the current thread until the signal is fired.",
          "Met le thread actuel en pause jusqu'à ce que le signal soit déclenché."
        ),
        returns: R("...any", "The arguments the signal was fired with.", "Les arguments avec lesquels le signal a été déclenché."),
        code: `local arg1, arg2 = Signal:Wait()`,
      },
      {
        id: "fire",
        nav: "Fire",
        h: L("Fire the signal", "Déclencher le signal"),
        sig: "Signal:Fire(...)",
        p: L(
          "Fires the signal. Each callback runs in its own thread, so an error or a yield in one callback doesn't affect the others.",
          "Déclenche le signal. Chaque callback s'exécute dans son propre thread, donc une erreur ou une attente dans un callback n'affecte pas les autres."
        ),
        params: [P("...", "any", "Arguments passed to every callback.", "Arguments passés à chaque callback.")],
        code: `Signal:Fire("Ohayo")`,
      },
      {
        id: "disconnect",
        nav: "Disconnect",
        h: L("Disconnect a connection", "Déconnecter une connexion"),
        sig: "connection:Disconnect()",
        p: L(
          "Disconnects a connection made with <code>:Connect()</code> or <code>:Once()</code>. It's safe to call more than once. <code>connection.Connected</code> tells you if it's still connected.",
          "Déconnecte une connexion créée avec <code>:Connect()</code> ou <code>:Once()</code>. On peut l'appeler plusieurs fois sans risque. <code>connection.Connected</code> indique si elle est toujours connectée."
        ),
        code: `local connection = Signal:Connect(function() end)
print(connection.Connected) -- true
connection:Disconnect()
print(connection.Connected) -- false`,
      },
      {
        id: "disconnectall",
        nav: "DisconnectAll",
        h: L("Disconnect everything", "Tout déconnecter"),
        sig: "Signal:DisconnectAll()",
        p: L(
          "Disconnects all connections from the signal.",
          "Déconnecte toutes les connexions du signal."
        ),
        code: `Signal:DisconnectAll()`,
      },
      {
        id: "destroy",
        nav: "Destroy",
        h: L("Destroy the signal", "Détruire le signal"),
        sig: "Signal:Destroy()",
        p: L(
          "Disconnects everything and clears the signal. Don't use it after this.",
          "Déconnecte tout et vide le signal. Ne l'utilisez plus après cela."
        ),
        code: `Signal:Destroy()`,
      },
    ],
  },

  // =====================================================================
  // INSTANCES
  // =====================================================================
  instances: {
    back: "learn",
    title: L("Instances", "Instances"),
    intro: L(
      "A wrapper around Roblox instances with property helpers, automatic cleanup and pooling (reusing instances instead of destroying them).",
      "Une enveloppe autour des instances Roblox avec des outils pour les propriétés, un nettoyage automatique et du pooling (réutiliser les instances au lieu de les détruire)."
    ),
    sections: [
      {
        id: "create",
        nav: L("Create", "Créer"),
        h: L("Create an instance", "Créer une instance"),
        sig: "UsagiAPI.Instance.new(InstanceConfigs)",
        p: L(
          "Creates a new instance (or clones one) and wraps it in an object with extra functions. The real Roblox instance is in <code>.Instance</code>. If you don't set a Parent, it is kept in a hidden Cache folder.",
          "Crée une nouvelle instance (ou en clone une) et l'enveloppe dans un objet avec des fonctions en plus. La vraie instance Roblox se trouve dans <code>.Instance</code>. Si vous ne définissez pas de Parent, elle est gardée dans un dossier Cache caché."
        ),
        params: [
          P("InstanceConfigs.Instance", "string | Instance", "A ClassName to create, or an Instance to clone.", "Un ClassName à créer, ou une Instance à cloner."),
          P("InstanceConfigs.Properties", "Properties?", "Properties to set on the new instance.", "Propriétés à appliquer à la nouvelle instance."),
          P("InstanceConfigs.LifeTime", "number?", "Destroys (or pools) the instance after this many seconds.", "Détruit (ou met en pool) l'instance après ce nombre de secondes."),
          P("InstanceConfigs.DoPooling", "boolean?", "Reuses a pooled instance when there is one, and pools it instead of destroying it.", "Réutilise une instance du pool s'il y en a une, et la met en pool au lieu de la détruire."),
        ],
        returns: R("InstanceAPI?", "The wrapper object, or nil if the instance couldn't be created.", "L'objet enveloppe, ou nil si l'instance n'a pas pu être créée."),
        code: `local InstanceAPI = UsagiAPI.Instance
local PartInstance = InstanceAPI.new({
	Instance = "Part", -- Could be a string or an instance.
	Properties = {
		Parent = workspace,
		Name = "CoolPart",
		Size = Vector3.new(1,1,1)
	},
	LifeTime = 10,
}) -- Creates a part with its properties, and then deleting it after 10 seconds.`,
      },
      {
        id: "registerpool",
        nav: "RegisterPool",
        h: L("Register an instance to the pool", "Enregistrer une instance dans le pool"),
        sig: "UsagiAPI.Instance.RegisterPool(inst, key)",
        p: L(
          "Adds an instance to the cache (the pool) so it can be reused later. Each key holds up to 100 instances, extra ones are destroyed.",
          "Ajoute une instance au cache (le pool) pour pouvoir la réutiliser plus tard. Chaque clé contient jusqu'à 100 instances, les instances en trop sont détruites."
        ),
        params: [
          P("inst", "Instance", "The instance to pool.", "L'instance à mettre en pool."),
          P("key", "string?", "The pool's key. Defaults to the instance's name.", "La clé du pool. Le nom de l'instance par défaut."),
        ],
        code: `UsagiAPI.Instance.RegisterPool(Instance.new("Part")) -- Registers a part to the cache.`,
      },
      {
        id: "getfrompool",
        nav: "GetFromPool",
        h: L("Get an instance from the pool", "Récupérer une instance du pool"),
        sig: "UsagiAPI.Instance.GetFromPool(name)",
        p: L(
          "Takes an instance out of the pool and wraps it. Returns nil if there is none left for that name.",
          "Sort une instance du pool et l'enveloppe. Retourne nil s'il n'en reste aucune pour ce nom."
        ),
        params: [P("name", "string", "The key the instance was pooled under.", "La clé sous laquelle l'instance a été mise en pool.")],
        returns: R("InstanceAPI?", "The wrapper object, or nil if the pool is empty.", "L'objet enveloppe, ou nil si le pool est vide."),
        code: `local PartInstance = UsagiAPI.Instance.GetFromPool("Part") -- Gets a part from the cache.
PartInstance:SetProperties({Parent = workspace, Position = Vector3.new(0, 10, 0), Color = Color3.fromRGB(255, 0, 0)}) -- setting properties`,
      },
      {
        id: "getproperties",
        nav: "GetProperties",
        h: L("Get the properties", "Obtenir les propriétés"),
        sig: "PartInstance:GetProperties()",
        p: L(
          "Gets the properties of the instance. Only properties that the API knows about (and that the instance actually has) are included.",
          "Obtient les propriétés de l'instance. Seules les propriétés que l'API connaît (et que l'instance possède réellement) sont incluses."
        ),
        returns: R("Properties?", "A table of property name to value.", "Une table nom de propriété vers valeur."),
        code: `local PartProperties = PartInstance:GetProperties()`,
      },
      {
        id: "setproperties",
        nav: "SetProperties",
        h: L("Set the properties", "Définir les propriétés"),
        sig: "PartInstance:SetProperties(newProperties)",
        p: L(
          "Sets new properties on the instance. Parent is always applied last.",
          "Définit de nouvelles propriétés sur l'instance. Le Parent est toujours appliqué en dernier."
        ),
        params: [P("newProperties", "Properties", "A table of property name to value.", "Une table nom de propriété vers valeur.")],
        code: `PartInstance:SetProperties({Name = "Cooler Part", Size = Vector3.new(5,5,5)})`,
      },
      {
        id: "destroy",
        nav: "Destroy",
        h: L("Destroy the instance", "Détruire l'instance"),
        sig: "PartInstance:Destroy()",
        p: L(
          "Destroys the instance. If DoPooling is true, it is pooled instead (moved to the cache folder until it's needed again).",
          "Détruit l'instance. Si DoPooling est vrai, elle est mise en pool à la place (déplacée dans le dossier cache jusqu'à ce qu'on en ait de nouveau besoin)."
        ),
        code: `PartInstance:Destroy()`,
      },
      {
        id: "dodebris",
        nav: "DoDebris",
        h: L("Destroy after a delay", "Détruire après un délai"),
        sig: "PartInstance:DoDebris(LifeTime)",
        p: L(
          "Destroys (or pools) the instance after LifeTime seconds. Calling it again replaces the previous timer.",
          "Détruit (ou met en pool) l'instance après LifeTime secondes. L'appeler de nouveau remplace le minuteur précédent."
        ),
        params: [P("LifeTime", "number", "Seconds before the instance is destroyed.", "Secondes avant que l'instance soit détruite.")],
        code: `PartInstance:DoDebris(5)`,
      },
    ],
  },

  // =====================================================================
  // NETWORK
  // =====================================================================
  network: {
    back: "learn",
    title: L("Network", "Réseau"),
    intro: L(
      "Networks are a wrapper around RemoteEvents to send data between the server and the clients. Create one on the server first, then use it on both sides.",
      "Les réseaux sont une enveloppe autour des RemoteEvents pour envoyer des données entre le serveur et les clients. Créez-en un d'abord côté serveur, puis utilisez-le des deux côtés."
    ),
    sections: [
      {
        id: "net-new",
        nav: "Network.new",
        h: L("Create a network", "Créer un réseau"),
        sig: "UsagiAPI.Network.new(name, ClassName)",
        p: L(
          "Creates a new Network object (on the server). On the client it waits for the remote the server created (up to 10 seconds), so create it on the server first. If the network already exists, the existing one is returned.",
          "Crée un nouvel objet Network (côté serveur). Côté client, il attend le remote créé par le serveur (jusqu'à 10 secondes), donc créez-le d'abord côté serveur. Si le réseau existe déjà, le réseau existant est retourné."
        ),
        params: [
          P("name", "string", "The network's name. 'Network' is reserved.", "Le nom du réseau. 'Network' est réservé."),
          P("ClassName", "string?", "'RemoteEvent' (default) or 'UnreliableRemoteEvent'.", "'RemoteEvent' (par défaut) ou 'UnreliableRemoteEvent'."),
        ],
        returns: R("NetworkAPI", "The network.", "Le réseau."),
        code: `local Network = UsagiAPI.Network.new("NetworkName")`,
      },
      {
        id: "net-getbyname",
        nav: "Network.GetByName",
        h: L("Get a network by name", "Obtenir un réseau par son nom"),
        sig: "UsagiAPI.Network.GetByName(name)",
        p: L(
          "Gets a Network object by its name.",
          "Obtient un objet Network par son nom."
        ),
        params: [P("name", "string", "The network's name.", "Le nom du réseau.")],
        returns: R("NetworkAPI", "The network.", "Le réseau."),
        code: `local Network2 = UsagiAPI.Network.GetByName("NetworkName")`,
      },
      {
        id: "net-fireserver",
        nav: "FireServer",
        h: L("Fire the server", "Envoyer au serveur"),
        sig: "Network:FireServer(...)",
        p: L(
          "Fires the server with any arguments you want. Works only on the client.",
          "Envoie les arguments de votre choix au serveur. Fonctionne uniquement côté client."
        ),
        params: [P("...", "any", "Arguments to send.", "Arguments à envoyer.")],
        code: `local Network = UsagiAPI.Network.new("NetworkName")
Network:FireServer("I'm cool yeah")`,
      },
      {
        id: "net-fireclient",
        nav: "FireClient",
        h: L("Fire a player", "Envoyer à un joueur"),
        sig: "Network:FireClient(player, ...)",
        p: L(
          "Fires a specific player with any arguments you want. Works on the client and the server (a client goes through the server).",
          "Envoie les arguments de votre choix à un joueur précis. Fonctionne côté client et côté serveur (un client passe par le serveur)."
        ),
        params: [
          P("player", "Player", "The player to fire.", "Le joueur à qui envoyer."),
          P("...", "any", "Arguments to send.", "Arguments à envoyer."),
        ],
        code: `local Network = UsagiAPI.Network.new("NetworkName")
Network:FireClient(somePlayer, "Blue") -- arg1 is "Blue"`,
      },
      {
        id: "net-fireallclients",
        nav: "FireAllClients",
        h: L("Fire all players", "Envoyer à tous les joueurs"),
        sig: "Network:FireAllClients(...)",
        p: L(
          "Fires all clients with any arguments you want. Works on the client and the server.",
          "Envoie les arguments de votre choix à tous les clients. Fonctionne côté client et côté serveur."
        ),
        params: [P("...", "any", "Arguments to send.", "Arguments à envoyer.")],
        code: `local Network = UsagiAPI.Network.new("NetworkName")
Network:FireAllClients("hmm")`,
      },
      {
        id: "net-fireotherclients",
        nav: "FireOtherClients",
        h: L("Fire every player except one", "Envoyer à tous sauf un joueur"),
        sig: "Network:FireOtherClients(...)",
        p: L(
          "Fires every client except one. On the client, it fires everyone except you. On the server, the first argument is the player to skip.",
          "Envoie à tous les clients sauf un. Côté client, cela envoie à tout le monde sauf vous. Côté serveur, le premier argument est le joueur à ignorer."
        ),
        params: [P("...", "any", "Arguments to send (on the server, the first one is the player to skip).", "Arguments à envoyer (côté serveur, le premier est le joueur à ignorer).")],
        code: `Network:FireOtherClients("hi everyone else") -- client
Network:FireOtherClients(playerToSkip, "hi") -- server`,
      },
      {
        id: "net-assign",
        nav: "Assign",
        h: L("Listen to the network", "Écouter le réseau"),
        sig: "Network:Assign(func)",
        p: L(
          "Assigns a function to the network: it runs on <code>OnServerEvent</code> on the server (the first argument is the player) and on <code>OnClientEvent</code> on the client.",
          "Assigne une fonction au réseau : elle s'exécute sur <code>OnServerEvent</code> côté serveur (le premier argument est le joueur) et sur <code>OnClientEvent</code> côté client."
        ),
        params: [P("func", "(...any) -> ()", "The function to run when the network is fired.", "La fonction à exécuter quand le réseau est déclenché.")],
        returns: R("RBXScriptConnection", "The connection.", "La connexion."),
        code: `local Network = UsagiAPI.Network.new("NetworkName")
local connection = Network:Assign(function(TypeVFX)
	if TypeVFX == "Emission" then
		--
	end
end)`,
      },
      {
        id: "net-relay",
        nav: "AllowClientRelay",
        h: L("Allow client relay", "Autoriser le relais client"),
        sig: "UsagiAPI.Network.AllowClientRelay = false",
        p: L(
          "On the server, set this to false to stop clients from using <code>FireClient</code>, <code>FireAllClients</code> and <code>FireOtherClients</code>. It's true by default.",
          "Côté serveur, mettez ceci à false pour empêcher les clients d'utiliser <code>FireClient</code>, <code>FireAllClients</code> et <code>FireOtherClients</code>. C'est vrai par défaut."
        ),
        note: L(
          "Any client can use those functions, so only leave this on if your listeners check what they receive.",
          "N'importe quel client peut utiliser ces fonctions, ne laissez donc ceci activé que si vos listeners vérifient ce qu'ils reçoivent."
        ),
        code: `UsagiAPI.Network.AllowClientRelay = false -- server`,
      },
    ],
  },

  // =====================================================================
  // OTHERS (everything that isn't in the pages above)
  // =====================================================================
  others: {
    back: "learn",
    title: L("Others", "Autres"),
    intro: L(
      "Everything else in the API: JSON, finding instances, properties, packages, math and client helpers.",
      "Tout le reste de l'API : JSON, recherche d'instances, propriétés, packages, maths et outils côté client."
    ),
    sections: [
      // ---------- Getting started ----------
      {
        id: "init",
        group: L("Getting started", "Pour commencer"),
        nav: "init",
        h: L("Initialize the API", "Initialiser l'API"),
        sig: "require(path.to.UsagiAPI).init()",
        p: L(
          "Loads the API. It works on both the server and the client, and calling it again returns the same API.",
          "Charge l'API. Elle fonctionne côté serveur et côté client, et l'appeler de nouveau retourne la même API."
        ),
        note: L(
          "Some features only work on one side: Cookies are server only, while <code>coreCall</code> and <code>DoVisualize</code> are client only.",
          "Certaines fonctions ne marchent que d'un côté : les Cookies sont réservés au serveur, tandis que <code>coreCall</code> et <code>DoVisualize</code> sont réservés au client."
        ),
        returns: R("API", "The API.", "L'API."),
        code: `local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UsagiAPI = require(ReplicatedStorage:WaitForChild("UsagiAPI")).init()`,
      },

      // ---------- JSON ----------
      {
        id: "encodejson",
        group: L("JSON", "JSON"),
        nav: "EncodeJSON",
        h: L("Encode JSON", "Encoder en JSON"),
        sig: "UsagiAPI.EncodeJSON(T)",
        p: L(
          "Converts a table into a JSON string.",
          "Convertit une table en chaîne JSON."
        ),
        params: [P("T", "table", "The table to encode.", "La table à encoder.")],
        returns: R("string", "The JSON string.", "La chaîne JSON."),
        code: `local T = {["Name"]="usagi", ["Value"]=100}
local JSON = UsagiAPI.EncodeJSON(T)
print(JSON) -- this would print {"Name":"usagi","Value":100}`,
      },
      {
        id: "decodejson",
        nav: "DecodeJSON",
        h: L("Decode JSON", "Décoder du JSON"),
        sig: "UsagiAPI.DecodeJSON(s)",
        p: L(
          "Converts a JSON string into a table.",
          "Convertit une chaîne JSON en table."
        ),
        params: [P("s", "string", "The JSON string to decode.", "La chaîne JSON à décoder.")],
        returns: R("table", "The decoded table.", "La table décodée."),
        code: `local JSON = '{"Name":"usagi","Value":100}'
local T = UsagiAPI.DecodeJSON(JSON)
print(T) -- this would print {["Name"]="usagi", ["Value"]=100}`,
      },

      // ---------- Finding instances ----------
      {
        id: "findfirstdescendant",
        group: L("Finding instances", "Trouver des instances"),
        nav: "FindFirstDescendant",
        h: L("Find a descendant", "Trouver un descendant"),
        sig: "UsagiAPI.FindFirstDescendant(parent, childname, classname)",
        p: L(
          "Finds the first descendant of a parent with a specific name, and a specific class if you give one.",
          "Trouve le premier descendant d'un parent avec un nom précis, et une classe précise si vous en donnez une."
        ),
        params: [
          P("parent", "Instance", "Where to search.", "Où chercher."),
          P("childname", "string", "The name to look for.", "Le nom à chercher."),
          P("classname", "string?", "Only match this class (uses IsA).", "Ne garde que cette classe (utilise IsA)."),
        ],
        returns: R("Instance?", "The descendant, or nil.", "Le descendant, ou nil."),
        code: `local part = UsagiAPI.FindFirstDescendant(workspace, "Part", "BasePart")
local thing = UsagiAPI.FindFirstDescendant(workspace, "Thing") -- Without specifying the ClassName`,
      },
      {
        id: "findfirstancestor",
        nav: "FindFirstAncestor",
        h: L("Find an ancestor", "Trouver un ancêtre"),
        sig: "UsagiAPI.FindFirstAncestor(inst, ancestorname, classname)",
        p: L(
          "Finds the closest ancestor of an instance with a specific name, and a specific class if you give one. It's handy for humanoid rigs, like accessories.",
          "Trouve l'ancêtre le plus proche d'une instance avec un nom précis, et une classe précise si vous en donnez une. Pratique pour les rigs d'humanoïdes, comme les accessoires."
        ),
        params: [
          P("inst", "Instance", "Where to start from.", "Le point de départ."),
          P("ancestorname", "string", "The name to look for.", "Le nom à chercher."),
          P("classname", "string?", "Only match this class (uses IsA).", "Ne garde que cette classe (utilise IsA)."),
        ],
        returns: R("Instance?", "The ancestor, or nil.", "L'ancêtre, ou nil."),
        code: `local character = UsagiAPI.FindFirstAncestor(handle, "Bob", "Model")
local thing = UsagiAPI.FindFirstAncestor(part, "Thing") -- Without specifying the ClassName`,
      },
      {
        id: "finddescendants",
        nav: "FindDescendants",
        h: L("Find all descendants", "Trouver tous les descendants"),
        sig: "UsagiAPI.FindDescendants(parent, childname, classname)",
        p: L(
          "Finds all descendants of a parent with a specific name, and a specific class if you give one.",
          "Trouve tous les descendants d'un parent avec un nom précis, et une classe précise si vous en donnez une."
        ),
        params: [
          P("parent", "Instance", "Where to search.", "Où chercher."),
          P("childname", "string", "The name to look for.", "Le nom à chercher."),
          P("classname", "string?", "Only match this class (uses IsA).", "Ne garde que cette classe (utilise IsA)."),
        ],
        returns: R("{Instance}", "A list of the matches.", "Une liste des résultats."),
        code: `local parts = UsagiAPI.FindDescendants(workspace, "Part", "BasePart")
local things = UsagiAPI.FindDescendants(workspace, "Thing") -- Without specifying the ClassName`,
      },
      {
        id: "findchildren",
        nav: "FindChildren",
        h: L("Find all children", "Trouver tous les enfants"),
        sig: "UsagiAPI.FindChildren(parent, childname, classname)",
        p: L(
          "Finds all children of a parent with a specific name, and a specific class if you give one.",
          "Trouve tous les enfants d'un parent avec un nom précis, et une classe précise si vous en donnez une."
        ),
        params: [
          P("parent", "Instance", "Where to search.", "Où chercher."),
          P("childname", "string", "The name to look for.", "Le nom à chercher."),
          P("classname", "string?", "Only match this class (uses IsA).", "Ne garde que cette classe (utilise IsA)."),
        ],
        returns: R("{Instance}", "A list of the matches.", "Une liste des résultats."),
        code: `local parts = UsagiAPI.FindChildren(workspace, "Part", "BasePart")
local things = UsagiAPI.FindChildren(workspace, "Thing") -- Without specifying the ClassName`,
      },

      // ---------- Properties ----------
      {
        id: "getproperties",
        group: L("Properties", "Propriétés"),
        nav: "GetProperties",
        h: L("Get the properties of an instance", "Obtenir les propriétés d'une instance"),
        sig: "UsagiAPI.GetProperties(inst)",
        p: L(
          "Gets the properties of an instance. Only properties that the API knows about (and that the instance actually has) are included.",
          "Obtient les propriétés d'une instance. Seules les propriétés que l'API connaît (et que l'instance possède réellement) sont incluses."
        ),
        params: [P("inst", "Instance", "The instance to read.", "L'instance à lire.")],
        returns: R("Properties", "A table of property name to value.", "Une table nom de propriété vers valeur."),
        code: `local inst = Instance.new("Part")
local instprops = UsagiAPI.GetProperties(inst) -- returns a properties table of the part.`,
      },
      {
        id: "setproperties",
        nav: "SetProperties",
        h: L("Set the properties of an instance", "Définir les propriétés d'une instance"),
        sig: "UsagiAPI.SetProperties(inst, props)",
        p: L(
          "Sets the properties of an instance. Parent is always applied last, and a property that fails to set only shows a warning.",
          "Définit les propriétés d'une instance. Le Parent est toujours appliqué en dernier, et une propriété qui échoue n'affiche qu'un avertissement."
        ),
        params: [
          P("inst", "Instance", "The instance to change.", "L'instance à modifier."),
          P("props", "Properties", "A table of property name to value.", "Une table nom de propriété vers valeur."),
        ],
        code: `local inst = Instance.new("Part")
UsagiAPI.SetProperties(inst, {Parent = workspace, Name = "CoolPart", Size = Vector3.new(1,1,1)}) -- Sets new properties to the part.`,
      },
      {
        id: "copyproperties",
        nav: "copyProperties",
        h: L("Copy properties", "Copier des propriétés"),
        sig: "UsagiAPI.copyProperties(inst1, inst2)",
        p: L(
          "Copies properties onto <code>inst1</code>, either from another instance or from a properties table. If you give an instance, both must be the same class.",
          "Copie des propriétés sur <code>inst1</code>, soit depuis une autre instance, soit depuis une table de propriétés. Si vous donnez une instance, les deux doivent être de la même classe."
        ),
        params: [
          P("inst1", "Instance", "The instance that receives the properties.", "L'instance qui reçoit les propriétés."),
          P("inst2", "Instance | Properties", "The instance (or table) to copy from.", "L'instance (ou la table) à copier."),
        ],
        code: `local inst1 = Instance.new("Part")
local inst2 = Instance.new("Part")
UsagiAPI.copyProperties(inst1, inst2) -- inst1 basically copies inst2's properties.`,
      },

      // ---------- Packages ----------
      {
        id: "loadpackage",
        group: L("Packages", "Packages"),
        nav: "LoadPackage",
        h: L("Load a package", "Charger un package"),
        sig: "UsagiAPI.LoadPackage(Name, isServer)",
        p: L(
          "Requires a ModuleScript by name from <code>ReplicatedStorage.Packages</code>. With <code>isServer</code> on the server, it looks in <code>ServerStorage.Packages</code> instead. If the package isn't found, it warns and returns nil.",
          "Fait un require d'un ModuleScript par son nom depuis <code>ReplicatedStorage.Packages</code>. Avec <code>isServer</code> côté serveur, il cherche dans <code>ServerStorage.Packages</code>. Si le package n'est pas trouvé, un avertissement s'affiche et nil est retourné."
        ),
        params: [
          P("Name", "string", "The ModuleScript's name.", "Le nom du ModuleScript."),
          P("isServer", "boolean?", "Look in ServerStorage instead (server only).", "Cherche dans ServerStorage à la place (serveur uniquement)."),
        ],
        returns: R("any?", "Whatever the module returns, or nil.", "Ce que le module retourne, ou nil."),
        code: `local Utils = UsagiAPI.LoadPackage("Utils") -- ReplicatedStorage.Packages.Utils
local Secret = UsagiAPI.LoadPackage("Secret", true) -- ServerStorage.Packages.Secret (server only)`,
      },

      // ---------- Math ----------
      {
        id: "factorial",
        group: L("Math", "Maths"),
        nav: "Factorial",
        h: L("Factorial", "Factorielle"),
        sig: "UsagiAPI.Factorial(n)",
        p: L(
          "Calculates n!. Returns nil if n is negative or not a whole number.",
          "Calcule n!. Retourne nil si n est négatif ou n'est pas un nombre entier."
        ),
        params: [P("n", "number", "A whole number, 0 or more.", "Un nombre entier, 0 ou plus.")],
        returns: R("number?", "The factorial, or nil.", "La factorielle, ou nil."),
        code: `print(UsagiAPI.Factorial(5)) -- 120`,
      },
      {
        id: "binomial",
        nav: "Binomial",
        h: L("Binomial", "Coefficient binomial"),
        sig: "UsagiAPI.Binomial(n, k)",
        p: L(
          "Calculates n choose k. Returns 0 if k is below 0 or above n, and nil if n is negative or n or k isn't a whole number.",
          "Calcule n choose k (k parmi n). Retourne 0 si k est inférieur à 0 ou supérieur à n, et nil si n est négatif ou si n ou k n'est pas un nombre entier."
        ),
        params: [
          P("n", "number", "The total.", "Le total."),
          P("k", "number", "How many to choose.", "Combien en choisir."),
        ],
        returns: R("number?", "The result, or nil.", "Le résultat, ou nil."),
        code: `print(UsagiAPI.Binomial(5, 2)) -- 10`,
      },
      {
        id: "sum",
        nav: "Sum",
        h: L("Sum", "Somme"),
        sig: "UsagiAPI.Sum(n)",
        p: L(
          "Adds up the numbers in a table. Values that aren't numbers are skipped, with a warning.",
          "Additionne les nombres d'une table. Les valeurs qui ne sont pas des nombres sont ignorées, avec un avertissement."
        ),
        params: [P("n", "{number}", "The numbers to add up.", "Les nombres à additionner.")],
        returns: R("number", "The sum.", "La somme."),
        code: `print(UsagiAPI.Sum({1, 2, 3})) -- 6`,
      },
      {
        id: "average",
        nav: "Average",
        h: L("Average", "Moyenne"),
        sig: "UsagiAPI.Average(n)",
        p: L(
          "Calculates the average of the numbers in a table. Returns 0 for an empty table, and values that aren't numbers are skipped, with a warning.",
          "Calcule la moyenne des nombres d'une table. Retourne 0 pour une table vide, et les valeurs qui ne sont pas des nombres sont ignorées, avec un avertissement."
        ),
        params: [P("n", "{number}", "The numbers to average.", "Les nombres dont on fait la moyenne.")],
        returns: R("number", "The average.", "La moyenne."),
        code: `print(UsagiAPI.Average({1, 2, 3})) -- 2`,
      },
      {
        id: "bezier",
        nav: "BezierCurve",
        h: L("Bezier curve", "Courbe de Bézier"),
        sig: "UsagiAPI.BezierCurve(TypeCurve, Points, T)",
        p: L(
          "Gets a point along a bezier curve. Linear needs 2 points, Quadratic needs 3 and Cubic needs 4.",
          "Obtient un point le long d'une courbe de Bézier. Linear demande 2 points, Quadratic en demande 3 et Cubic en demande 4."
        ),
        note: L(
          "You can also call <code>LinearBezier(p0, p1, t)</code>, <code>QuadraticBezier(p0, p1, p2, t)</code> and <code>CubicBezier(p0, p1, p2, p3, t)</code> directly.",
          "Vous pouvez aussi appeler directement <code>LinearBezier(p0, p1, t)</code>, <code>QuadraticBezier(p0, p1, p2, t)</code> et <code>CubicBezier(p0, p1, p2, p3, t)</code>."
        ),
        params: [
          P("TypeCurve", "'Linear' | 'Quadratic' | 'Cubic'", "The kind of curve.", "Le type de courbe."),
          P("Points", "{Vector3 | CFrame}", "The control points, in order.", "Les points de contrôle, dans l'ordre."),
          P("T", "number", "How far along the curve, from 0 (start) to 1 (end).", "Position sur la courbe, de 0 (début) à 1 (fin)."),
        ],
        returns: R("Vector3 | CFrame", "The point on the curve (or nil if the curve type isn't supported).", "Le point sur la courbe (ou nil si le type de courbe n'est pas supporté)."),
        code: `local p0, p1, p2 = Vector3.new(0,0,0), Vector3.new(5,10,0), Vector3.new(10,0,0)
local position = UsagiAPI.BezierCurve("Quadratic", {p0, p1, p2}, 0.5)`,
      },

      // ---------- Client only ----------
      {
        id: "corecall",
        group: L("Client only", "Client uniquement"),
        nav: "coreCall",
        h: L("Call a core GUI method", "Appeler une méthode de la GUI du cœur"),
        sig: "UsagiAPI.coreCall(method, ...)",
        p: L(
          "Calls a StarterGui method (like SetCore or SetCoreGuiEnabled), and retries while the CoreScripts haven't loaded yet. Returns whatever the method returns (e.g. GetCore), or nil if it kept failing. Works only on the client.",
          "Appelle une méthode de StarterGui (comme SetCore ou SetCoreGuiEnabled), et réessaie tant que les CoreScripts ne sont pas chargés. Retourne ce que la méthode retourne (par ex. GetCore), ou nil si elle a continué d'échouer. Fonctionne uniquement côté client."
        ),
        params: [
          P("method", "string", "The StarterGui method's name.", "Le nom de la méthode de StarterGui."),
          P("...", "any", "Arguments for the method.", "Arguments de la méthode."),
        ],
        returns: R("any?", "Whatever the method returns.", "Ce que la méthode retourne."),
        code: `-- Works only on client btw
UsagiAPI.coreCall("SetCore", "ResetButtonCallback", false)
UsagiAPI.coreCall("SetCoreGuiEnabled", Enum.CoreGuiType.Chat, false) -- These are just examples, you can enable/disable more GUI stuff.`,
      },
    ],
  },

  // =====================================================================
  // ADDONS (opened from the Addons menu in the top nav)
  // =====================================================================
  kurimanju: stub("Kurimanju", "Kurimanju", "home", { download: "Assets/Downloads/Kurimanju.rbxm" }),
  shisa: stub("Shisa", "Shisa", "home", { download: "Assets/Downloads/Shisa.rbxm" }),
};
