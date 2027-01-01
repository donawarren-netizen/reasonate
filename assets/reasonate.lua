-- Turns plain lists into Reasonate boards, questions and puzzles.
--
--   ::: {.board}                    one row of the table per line, top to bottom
--   - Q: Which animals make good pets?
--   - PRO: Cats make good pets.
--   - PRO: Cats are independent. | PRO: People like independent pets.
--   - below right CON: People like to feel needed.
--   :::
--
--   |            the next note goes to the RIGHT of this one: a bridge
--   below right  this row hangs under the right-hand note above (otherwise the left)
--   //           two separate notes, one under each note above
--   &            the next note is a SEPARATE support or objection beside this one, with a gap
--                (::: {.board .arrows} closes the gap and draws an arrow on each note instead)
--   a | b | c    three notes that work together
--   a & b | c    two separate notes, the second with its own bridge; then
--   d // e | f   one note under a, and one with its own bridge under b
--   agreed PRO: ...  disputed PRO: ...  uncertain PRO: ...
--                a note the players have marked with a check, an X or a question mark
--   loose CON: ...   on a line of its own, after the map: a note not yet placed
--   ___          a blank note
--   {.board say="..."}  replaces the last speech bubble's words ({.board say="none"} removes it)
--
-- Color and position decide everything else. Below: same color supports, different
-- color objects. To the right: same color builds the bridge, different color breaks it.
--
--   ::: {.puzzle}   the same lines, plus:
--     given PRO: ...   already on the board
--     extra PRO: ...   a decoy, on a line of its own, after the map
--     {.puzzle hint="..."}  what to say when some notes are misplaced
--     <>               like |, but the two notes may go either way round
--   ::: {.ask answer="support"}   guess support or objection first, then the text appears
--   ::: {.ask} with a ::: {.choices} list of "- [x] right" and "- [ ] wrong" answers
--   :::: {.walk} holding several ::: {.step} blocks, shown one at a time on the web

local names = { Q = "Question", PRO = "PRO", CON = "CON" }
local fills = { Q = "#c8e27c", PRO = "#f5df80", CON = "#bfe4f5" }

local function html(s) return pandoc.RawBlock("html", s) end
local function typ(s) return pandoc.RawBlock("typst", s) end
local function icon(id) return '<svg class="ico" viewBox="0 0 40 40" aria-hidden="true"><use href="#rz-' .. id .. '"/></svg>' end
local function to_html(inl) return (pandoc.write(pandoc.Pandoc({ pandoc.Plain(inl) }), "html"):gsub("%s+$", "")) end

local pics = { support = "pillar", objection = "broken", build = "bridge", ["break"] = "gap" }
local label = { question = "Question", claim = "Claim", answer = "Answer", support = "Support", objection = "Objection", joint = "Works together", build = "Build bridge", ["break"] = "Break bridge" }
local spoken = { question = "question", claim = "the claim at issue", answer = "answers the question", support = "supports the claim above", objection = "objects to the claim above",
  joint = "works together with the notes beside it",
  build = "builds the bridge for the claim to its left", ["break"] = "breaks the bridge for the claim to its left" }
local bubble = { answer = "This answers the question.",
  support = "This gives us reason to think that the claim above it is <b>true</b>.",
  objection = "This gives us reason to think that the claim above it is <b>false</b>." }

---------------------------------------------------------------- reading a list
local function read_note(inl)
  local marks = { agreed = "agreement", disputed = "disagreement", uncertain = "uncertainty" }
  local n = { given = false, extra = false, loose = false, under = "left" }
  while #inl > 0 do
    local x = inl[1]
    if x.t == "Space" or x.t == "SoftBreak" then inl:remove(1)
    elseif x.t == "Str" and (x.text == "given" or x.text == "extra" or x.text == "loose") then n[x.text] = true; inl:remove(1)
    elseif x.t == "Str" and marks[x.text] then n.mark, n.marked = x.text, marks[x.text]; inl:remove(1)
    elseif x.t == "Str" and x.text == "below" then inl:remove(1)
    elseif x.t == "Str" and x.text == "right" then n.under = "right"; inl:remove(1)
    elseif x.t == "Str" and names[x.text:match("^(%u+):$") or ""] then
      n.kind = x.text:match("^(%u+)"); inl:remove(1); break
    else break end
  end
  if inl[1] and inl[1].t == "Space" then inl:remove(1) end
  while #inl > 0 and inl[#inl].t == "Space" do inl:remove(#inl) end
  n.text = pandoc.utils.stringify(inl)
  if not n.kind then error("A Reasonate note must start with Q:, PRO: or CON: -> " .. n.text) end
  if n.text:match("^_+$") then n.text, n.html, n.blank = "", "&nbsp;", true else n.html = to_html(inl) end
  return n
end

-- notes in reading order, each with role, row and x (its center, in half-notes)
local function read_map(div)
  local out, extras, loose, wide, row, L, R = {}, {}, {}, false, 0, nil, nil
  local function below(n, up) return (not up) and (n.kind == "Q" and "question" or "claim") or up.kind == "Q" and "answer" or up.kind == n.kind and "support" or "objection" end
  div:walk({ BulletList = function(list)
    for _, item in ipairs(list.content) do
      local segs, sep, sep1 = { pandoc.Inlines({}) }, nil, nil
      for _, x in ipairs(pandoc.utils.blocks_to_inlines(item)) do
        if x.t == "Str" and (x.text == "|" or x.text == "//" or x.text == "<>" or x.text == "&") then sep = x.text; sep1 = sep1 or sep; segs[#segs + 1] = pandoc.Inlines({})
        else segs[#segs]:insert(x) end
      end
      local a = read_note(segs[1])
      if a.extra then extras[#extras + 1] = a
      elseif a.loose then loose[#loose + 1] = a
      else
        row = row + 1
        local up = a.under == "right" and R or L
        a.role, a.row, a.up = below(a, up), row, up
        out[#out + 1] = a
        if not sep then
          a.x = up and up.x or 0
          if up and up.apart then a.apart, a.kid = up.apart, true end
          if a.under == "right" then wide = true end
          L, R = a, nil
        else
          local b = read_note(segs[2]); wide = true
          b.row = row; out[#out + 1] = b
          if segs[3] and (sep1 == "&" or sep1 == "//") then
            local c, under = read_note(segs[3]), sep1 == "&" and up or R
            c.row, out[#out + 1] = row, c
            b.role, b.up, c.left = below(b, under), under, b
            c.role, c.lead = c.kind == b.kind and "build" or "break", b.role
            if sep1 == "&" then a.x, b.x, c.x = up.x - 2, up.x + 1, up.x + 3
            else a.x, b.x, c.x = L.x, R.x - 1, R.x + 1; a.apart, b.apart = "l", "r" end
            L, R = a, sep1 == "&" and b or c
            goto next_row
          elseif sep == "//" then
            b.role, b.up, a.x, b.x = below(b, R), R, L.x, R.x
            a.apart, b.apart, a.kid, b.kid = L.apart, R.apart, true, true
          elseif sep == "&" then
            b.role, b.up, a.x, b.x = below(b, up), up, up.x - 1, up.x + 1
            a.apart, b.apart = "l", "r"
          elseif segs[3] then
            local c = read_note(segs[3])
            c.row, out[#out + 1] = row, c
            b.role, c.role, b.left, c.left = "joint", "joint", a, a
            a.x, b.x, c.x = up.x - 2, up.x, up.x + 2
          else
            b.role = b.kind == a.kind and "build" or "break"
            b.lead, b.left = a.role, a
            a.x, b.x = up.x - 1, up.x + 1
            b.either = sep == "<>"
          end
          L, R = a, b
        end
      end
      ::next_row::
    end
  end })
  local lo, hi = 99, -99
  for _, n in ipairs(out) do lo, hi = math.min(lo, n.x), math.max(hi, n.x) end
  for _, n in ipairs(out) do n.col = n.x - lo + 1 end
  return { notes = out, extras = extras, loose = loose, wide = wide, cols = hi - lo + 2, rows = row }
end

local function says(n)
  if n.role ~= "build" and n.role ~= "break" then return bubble[n.role] or "" end
  local verb = n.lead == "objection" and "object to" or "support"
  return "Shows why the claim to the left is <b>" .. (n.role == "build" and "able" or "unable") .. "</b> to " .. verb .. " the claim above."
end
local function tile(role, extra)
  return '<span class="tile' .. (extra or "") .. (pics[role] and "" or " none") .. '">' .. (pics[role] and icon(pics[role]) or "") .. "</span>"
end
local function paper(n, arrow)
  return string.format('<span class="note %s' .. (n.mark and " marked" or "") .. '">' .. (n.mark and '<svg class="rz-mark" viewBox="0 0 40 40" aria-hidden="true"><use href="#rz-' .. n.mark .. '"/></svg><span class="visually-hidden">Marked for ' .. n.marked .. ".</span>" or "") .. (arrow and '<svg class="arrow ' .. n.apart .. '" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 15 5M7 4h9v9"/></svg>' or "") .. '<span class="tag">%s</span><span class="t">%s</span></span>', n.kind:lower(), names[n.kind],
    n.blank and '&nbsp;<span class="visually-hidden">blank</span>' or n.html)
end

-- what a screen reader hears after a note: how it bears on which claim
local function aloud(n, before, bubble)
  local function name(m) return m.blank and "the claim above" or "“" .. m.html:gsub("<[^>]+>", ""):gsub("[%.%?!]$", "") .. "”" end
  local what = n.left and n.left.up and name(n.left.up) or "the claim above"
  local verb = n.lead == "objection" and "object to " or "support "
  if n.role == "build" or n.role == "break" then
    local s = n.role == "build" and "builds a bridge" or "breaks the bridge"
    return bubble and s or s .. ": shows why the claim just before it is " .. (n.role == "build" and "able" or "unable") .. " to " .. verb .. what
  end
  if n.role == "joint" then return "works together with the claim just before it to support " .. what end
  if (n.role == "support" or n.role == "objection") and n.up ~= before then return (n.role == "support" and "supports " or "objects to ") .. name(n.up) end
  return spoken[n.role]
end

---------------------------------------------------------------- boards
local boards = 0 -- "This answers the question" shows on a page's first map only
local function board_html(div)
  boards = boards + 1
  local m, h = read_map(div), {}
  local build, last = div.classes:includes("build"), #m.notes
  local arrows = div.classes:includes("arrows")
  local custom = div.attributes.say and to_html(pandoc.utils.blocks_to_inlines(pandoc.read(div.attributes.say, "markdown").blocks))
  h[1] = string.format('<ol class="rz-board%s%s" role="list" aria-label="Map" style="--cols:%d">', build and " build" or "", (m.wide and " wide" or "") .. (m.cols > 6 and " big" or "") .. (#m.loose > 0 and " has-loose" or ""), m.cols)
  for i, n in ipairs(m.notes) do
    local say = says(n)
    if not build and i < last and not (n.role == "answer" and boards == 1 and not m.wide) then say = "" end
    if i == last and custom then say = custom == "none" and "" or custom end
    -- the spoken "(answer)" says the same thing as this bubble, so screen readers skip the bubble
    local b = say ~= "" and '<span class="bubble"' .. (say == bubble.answer and ' aria-hidden="true"' or "") .. '>' .. say .. "</span>" or ""
    local hidden = '<span class="visually-hidden"> (' .. aloud(n, m.notes[i - 1], say ~= "" and not (i == last and custom)) .. ")</span>"
    if m.wide then
      local side = (n.role == "build" or n.role == "break" or (n.x > m.notes[1].x and m.notes[i - 1].row == n.row)) and " r" or ""
      h[#h + 1] = string.format('<li%s style="grid-area:%d/%d/auto/span 2">%s%s%s</li>', n.apart and not arrows and ' class="apart-' .. n.apart .. '"' or "", n.row, n.col, tile(n.role, side), paper(n, arrows and not n.kid and n.apart), hidden)
      if b ~= "" then h[#h + 1] = string.format('<li style="grid-area:%d/%d/auto/span 2">%s</li>', n.row + 1, n.col, b) end
    else
      h[#h + 1] = "<li>" .. tile(n.role) .. paper(n) .. b .. hidden .. "</li>"
    end
  end
  h[#h + 1] = "</ol>"
  if #m.loose > 0 then
    h[#h + 1] = '<ul class="rz-loose wood" role="list" aria-label="Notes not yet placed">'
    for _, n in ipairs(m.loose) do h[#h + 1] = "<li>" .. paper(n) .. "</li>" end
    h[#h + 1] = "</ul>"
  end
  return html(table.concat(h))
end

local function tstr(s) return '"' .. s:gsub('\\', '\\\\'):gsub('"', '\\"') .. '"' end
local function board_typst(m, puzzle, arrows)
  local w = m.wide and 200 / m.cols or 78
  if w > 78 then w = 78 end
  local high = (m.wide and m.cols > 3) and 50 or 36
  local t = { string.format('#block(breakable: false, fill: rgb("#6b4423"), inset: 10pt, width: 100%%, height: %.0fpt)[', (m.rows + (#m.loose > 0 and 1.6 or 0)) * high + 16) }
  for i, n in ipairs(m.loose) do
    local lw = math.min(100 / #m.loose, 50)
    local x0 = (100 - lw * #m.loose) / 2
    t[#t + 1] = string.format('#place(dx: %.2f%%, dy: %.1fpt, rotate(%ddeg, box(fill: rgb("%s"), width: %.2f%%, height: %dpt, inset: 5pt)[#set align(center); #set par(justify: false, leading: 0.4em); #text(size: 7.5pt)[%s] \\ #text(size: 9.5pt, %s)]))\n',
      x0 + (i - 1) * lw + 1, (m.rows + 0.25) * high, i % 2 == 0 and 2 or -2, fills[n.kind], lw - 3, high + 6, n.kind, tstr(n.text))
  end
  for _, n in ipairs(m.notes) do
    local hole = puzzle and not n.given
    local dx = m.wide and (n.col - 1) * 100 / m.cols or 11
    local w = w
    if n.apart and not arrows then w = w - 2; if n.apart == "r" then dx = dx + 2 end end
    t[#t + 1] = string.format('#place(dx: %.2f%%, dy: %dpt, box(fill: %s, stroke: %s, width: %.2f%%, height: %dpt, inset: 5pt)[#set align(center); #set par(justify: false, leading: 0.4em); #text(size: 7.5pt, fill: %s)[%s] \\ #text(size: 9.5pt, %s)])\n',
      dx, (n.row - 1) * high, hole and "none" or 'rgb("' .. fills[n.kind] .. '")', hole and '(paint: white, dash: "dashed")' or "none", w - 1.2, high - 4,
      hole and "white" or "black", n.kind == "Q" and "Question" or (arrows and n.apart and not n.kid and (n.apart == "l" and "↗ " or "↖ ") or "") .. n.kind .. " · " .. (n.mark and ({ agreed = "✓", disputed = "✗", uncertain = "?" })[n.mark] .. " " .. n.marked or label[n.role]:lower()), tstr(hole and "" or n.text))
  end
  t[#t + 1] = "]"
  return typ(table.concat(t))
end

---------------------------------------------------------------- puzzles
local function puzzle_html(div)
  local m, pool, map, k = read_map(div), {}, {}, 0
  local function card(n, id)
    pool[#pool + 1] = string.format('<button type="button" class="note %s" draggable="true" data-slot="%s" aria-pressed="false"><span class="tag">%s</span><span class="t">%s</span></button>', n.kind:lower(), id, names[n.kind], n.html)
  end
  for i, n in ipairs(m.notes) do
    local place = m.wide and string.format((n.apart and ' class="apart-' .. n.apart .. '"' or "") .. ' style="grid-area:%d/%d/auto/span 2"', n.row, n.col) or ""
    if n.given then map[#map + 1] = "<li" .. place .. ">" .. paper(n) .. '<span class="visually-hidden"> (' .. aloud(n, m.notes[i - 1]) .. ")</span></li>"
    else
      k = k + 1
      card(n, k)
      n.ok = tostring(k)
      if n.either then n.ok = (k - 1) .. "," .. k end
      local nx = m.notes[i + 1]
      if nx and nx.either then n.ok = k .. "," .. (k + 1) end
      n.slot = k
      local at = n.left or n.role ~= "answer" and n.up
      at = at and ((n.left and ", for " or n.role == "support" and " for " or " to ") .. (at.slot and "the note in space " .. at.slot or "“" .. at.html:gsub("<[^>]+>", ""):gsub("[%.%?!]$", "") .. "”")) or ""
      local name = names[n.kind] == "Question" and "Question" or label[n.role]
      local pic = pics[n.role] and icon(pics[n.role]) or ""
      if m.wide then
        map[#map + 1] = string.format('<li%s><button type="button" class="slot %s" data-slot="%s" data-name="%s, %s"><span class="hint">%s%s</span></button></li>', place, n.kind:lower(), n.ok, "Space " .. k .. ", " .. names[n.kind], name:lower() .. at, pic, name)
      else
        map[#map + 1] = string.format('<li><span class="tile %s">%s</span><button type="button" class="slot" data-slot="%s" data-name="%s"><span class="hint">%s</span></button></li>', n.kind:lower(), pic ~= "" and pic or '<b aria-hidden="true">' .. name:sub(1, 1) .. "</b>", n.ok, "Space " .. k .. ", " .. name:lower() .. at, name)
      end
    end
  end
  for _, n in ipairs(m.extras) do card(n, "") end
  return html('<div class="rz-puzzle' .. (m.wide and " wide" or "") .. '"' .. (div.attributes.hint and ' data-hint="' .. div.attributes.hint:gsub("&", "&amp;"):gsub('"', "&quot;") .. '"' or "") .. '><div class="pool" role="group" aria-label="Notes to place">' .. table.concat(pool) ..
    '</div><ol class="slots" role="list" aria-label="Map to fill in" style="--cols:' .. m.cols .. '">' .. table.concat(map) ..
    '</ol><div class="act"><button type="button" class="check">Check my map</button><button type="button" class="reset">Start over</button><p class="msg" role="status"></p></div></div>')
end
local function puzzle_typst(div)
  local m, list, t = read_map(div), {}, {}
  for _, n in ipairs(m.notes) do if not n.given then list[#list + 1] = n end end
  for _, n in ipairs(m.extras) do list[#list + 1] = n end
  table.sort(list, function(a, b) return a.text < b.text end) -- so print doesn't give away the answer
  for _, n in ipairs(list) do t[#t + 1] = pandoc.Plain({ pandoc.Str(names[n.kind] .. ": " .. n.text) }) end
  -- one block, so the map and its notes stay on the same page
  return typ("#block(breakable: false)[\n" .. board_typst(m, true).text .. "\n" .. pandoc.write(pandoc.Pandoc({ pandoc.BulletList(t) }), "typst") .. "\n]")
end

---------------------------------------------------------------- guess first
local function ask_html(div)
  local buttons, body = {}, pandoc.Blocks({})
  local function add(v, right, pic) buttons[#buttons + 1] = '<button type="button"' .. (right and ' data-right="1"' or "") .. ">" .. pic .. "<span>" .. v .. "</span></button>" end
  for _, b in ipairs(div.content) do
    if b.t == "Div" and b.classes:includes("choices") then
      b:walk({ BulletList = function(l) for _, item in ipairs(l.content) do
        local inl = pandoc.utils.blocks_to_inlines(item)
        local box = inl:remove(1).text; if inl[1].t == "Space" then inl:remove(1) end
        add(to_html(inl), box == "☒", "")
      end end })
    else body:insert(b) end
  end
  if #buttons == 0 then
    add("Supporting it", div.attributes.answer == "support", icon("pillar"))
    add("Objecting to it", div.attributes.answer == "objection", icon("broken"))
  end
  body:insert(1, html('<div class="rz-ask"><div class="choices">' .. table.concat(buttons) .. '</div><div class="reveal">'))
  body:insert(html("</div></div>"))
  return body
end
local function ask_print(div)
  return div.content:walk({ Div = function(d) if d.classes:includes("choices") then return {} end end })
end

-- in print, keep a heading on the same page as the paragraph or map that follows it
local function keep(blocks)
  local out, i = pandoc.Blocks({}), 1
  local function is_map(b) return b and b.t == "RawBlock" and b.format == "typst" and b.text:match("^#block%(breakable") end
  while i <= #blocks do
    local n = blocks[i].t == "Header" and (is_map(blocks[i + 1]) and 1 or is_map(blocks[i + 2]) and 2 or blocks[i + 1] and blocks[i + 1].t == "Para" and 1)
    if n then
      out:insert(typ("#block(breakable: false)["))
      for k = i, i + n do out:insert(blocks[k]) end
      out:insert(typ("]")); i = i + n + 1
    else out:insert(blocks[i]); i = i + 1 end
  end
  return out
end

local web
local function maps(div)
  if div.classes:includes("board") then return web and board_html(div) or board_typst(read_map(div), false, div.classes:includes("arrows")) end
  if div.classes:includes("puzzle") then return web and puzzle_html(div) or puzzle_typst(div) end
end
local function pass(div)
  if div.classes:includes("web-only") and not web then return {}, false end
  local m = maps(div)
  if m then return m, false end
  if div.classes:includes("ask") then
    div.content = div.content:walk({ Div = maps })
    return web and ask_html(div) or ask_print(div), false
  end
end
-- in print, links to other pages go to the website
local function link(l)
  local page = not web and l.target:match("^%.?%.?/?([%w/-]+)%.qmd")
  if page then
    local lesson = page == "summary" or page == "index" or page:match("^moves/")
    l.target = "https://letsreasonate.org/" .. (lesson and page or "moves/" .. page) .. ".html"
    return l
  end
end
return {
  { Meta = function() web = quarto.doc.is_format("html") end },
  { Link = link },
  { traverse = "topdown", Div = pass },
  { Blocks = function(b) if not web then return keep(b) end end },
}
