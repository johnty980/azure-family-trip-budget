const { randomUUID } = require("node:crypto");
module.exports = function () {
  const data = new Map();
  return { async get(owner) { return data.get(owner); },
    async save(owner, value, revision) {
      if ((data.get(owner)?.revision || null) !== revision) return {conflict:true};
      const doc = {...value,revision:'"'+randomUUID()+'"'};
      data.set(owner,doc);
      return doc;
    } };
};
