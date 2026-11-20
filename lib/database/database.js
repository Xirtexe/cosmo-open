"use strict";
const __L = () => require("../lang/lang"), 
  LX = new Proxy({}, { get: (proxyTarget, getDatabaseFilePath) => typeof getDatabaseFilePath === "string" ? __L().getString("x_database")[getDatabaseFilePath] : undefined }), 
  __fmt = (...formatArguments) => __L().fmt(...formatArguments), 
  database = ((() => {
  const fs = require("fs"), 
    pathModule = require("path"), 
    dir = process.env.COSMO_DATA_DIR ? pathModule.resolve(process.env.COSMO_DATA_DIR) : pathModule.join(process.cwd(), "data"), 
    existingScopes = /^[A-Za-z0-9_-]+$/;
  function file(input) {
    if (!existingScopes.test(String(input)))
      throw new Error(__fmt(LX.INVALID_DATABASE_NAME, ({ v1: input })));
    return pathModule.join(dir, "".concat(input, ".json"));
  }
  const options = {
    dir,
    file,
    read(input, input2 = {}) {
      try {
        {
          const fileContents = fs.readFileSync(file(input), "utf8");
          return fileContents.trim() ? JSON.parse(fileContents) : input2;
        }
      }
      catch {
        return input2;
      }
    },
    write(input, input2) {
      try {
        {
          fs.mkdirSync(dir, { recursive: true });
          const sourceData = file(input), 
            temporaryFilePath = "".concat(sourceData, ".").concat(process.pid, ".tmp");
          return fs.writeFileSync(temporaryFilePath, JSON.stringify(input2, null, 2)), fs.renameSync(temporaryFilePath, sourceData), true;
        }
      }
      catch {
        return false;
      }
    },
    update(chatJid, updater, input = {}) {
      {
        const sourceData = options.read(chatJid, input), 
          sourceData2 = updater(sourceData);
        return options.write(chatJid, (sourceData2 === undefined) ? sourceData : sourceData2);
      }
    }
  };
  return { dbController: options, DATA_DIR: dir };
})()), 
  hostsync = ((() => {
  const fs2 = require("fs"), 
    pathModule = require("path"), 
    { dbController } = database, 
    readVariables = () => dbController.read("variables", {}), 
    writeVariables = input => dbController.write("variables", input), 
    detectPlatform = () => {
    {
      if (process.env.RENDER || process.env.RENDER_SERVICE_ID)
        return "render";
      if (process.env.RAILWAY_ENVIRONMENT_ID || process.env.RAILWAY_PROJECT_ID || process.env.RAILWAY_SERVICE_ID)
        return "railway";
      if (process.env.KOYEB_APP_NAME || process.env.KOYEB_SERVICE_NAME || process.env.KOYEB_SERVICE_ID)
        return "koyeb";
      if (process.env.DYNO || process.env.HEROKU_APP_NAME)
        return "heroku";
      return "local";
    }
  }, 
    detectPlatform2 = input => {
    {
      const environmentVariableValue = process.env[input];
      if (!environmentVariableValue)
        throw new Error(__fmt(LX.IS_NOT_SET_ON_THE, ({ v1: input })));
      return environmentVariableValue;
    }
  };
  async function parseJson(httpMethod, requestUrl, requestHeaders, requestBody) {
    const response = await fetch(requestUrl, ({
      method: httpMethod,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...requestHeaders
      },
      body: (requestBody === undefined) ? undefined : JSON.stringify(requestBody),
      signal: AbortSignal.timeout(20000)
    })), 
      responseText = await response.text();
    let responseData;
    try {
      responseData = responseText ? JSON.parse(responseText) : {};
    }
    catch {
      responseData = { raw: responseText };
    }
    if (!response.ok) {
      throw new Error("".concat(response.status, " ").concat(String((responseData.message || responseData.error || responseText || "")).slice(0, 150)));
    }
    return responseData;
  }
  const getRenderHeaders = () => ({ Authorization: "Bearer ".concat(detectPlatform2("RENDER_API_KEY")) }), 
    getRenderEnvironmentVariableUrl = input => "https://api.render.com/v1/services/".concat(detectPlatform2("RENDER_SERVICE_ID"), "/env-vars/").concat(encodeURIComponent(input)), 
    deployRenderService = () => parseJson("POST", "https://api.render.com/v1/services/".concat(detectPlatform2("RENDER_SERVICE_ID"), "/deploys"), getRenderHeaders(), { clearCache: "do_not_clear" });
  async function runRailwayGraphQL(graphqlQuery, variables) {
    const responseText = await (parseJson("POST", "https://backboard.railway.app/graphql/v2", ({ Authorization: "Bearer ".concat(detectPlatform2("RAILWAY_API_TOKEN")) }), ({ query: graphqlQuery, variables: { input: variables } })));
    if (responseText.errors && responseText.errors.length)
      throw new Error(responseText.errors[0].message);
    return responseText.data;
  }
  const getRailwayIdentifiers = () => ({
    projectId: detectPlatform2("RAILWAY_PROJECT_ID"),
    environmentId: detectPlatform2("RAILWAY_ENVIRONMENT_ID"),
    serviceId: detectPlatform2("RAILWAY_SERVICE_ID")
  }), 
    getHerokuHeaders = () => ({
    Authorization: "Bearer ".concat(detectPlatform2("HEROKU_API_KEY")),
    Accept: "application/vnd.heroku+json; version=3"
  }), 
    getHerokuConfigVariablesUrl = () => "https://api.heroku.com/apps/".concat(detectPlatform2("HEROKU_APP_NAME"), "/config-vars"), 
    getKoyebHeaders = () => ({ Authorization: "Bearer ".concat(detectPlatform2("KOYEB_API_TOKEN")) });
  async function getKoyebServiceId(requestHeaders) {
    if (process.env.KOYEB_SERVICE_ID)
      return process.env.KOYEB_SERVICE_ID;
    const serviceName = detectPlatform2("KOYEB_SERVICE_NAME"), 
      graphqlResponse = await (parseJson("GET", ("https://app.koyeb.com/v1/services?name=".concat(encodeURIComponent(serviceName))), requestHeaders)), 
      service = graphqlResponse.services || [].find(item => item.name === serviceName) || (graphqlResponse.services || [])[0];
    if (!service)
      throw new Error(LX.KOYEB_SERVICE_NOT_FOUND_SET);
    return service.id;
  }
  async function updateKoyebService(updateEnvironmentVariables) {
    {
      const koyebHeaders = getKoyebHeaders(), 
        serviceListResponse = await getKoyebServiceId(koyebHeaders), 
        service = (await (parseJson("GET", "https://app.koyeb.com/v1/services/".concat(serviceListResponse), koyebHeaders))).service, 
        latestDeploymentId = service.latest_deployment_id;
      if (!latestDeploymentId)
        throw new Error(LX.KOYEB_DEPLOYMENT_NOT_FOUND);
      const deployment = (await (parseJson("GET", "https://app.koyeb.com/v1/deployments/".concat(latestDeploymentId), koyebHeaders))).deployment, 
        definition = deployment.definition || {};
      definition.env = updateEnvironmentVariables((definition.env || [])), await parseJson("PATCH", "https://app.koyeb.com/v1/services/".concat(serviceListResponse), koyebHeaders, { definition });
    }
  }
  const resolvedPath = pathModule.resolve(__dirname, "..", "..", ".env");
  function updateEnvironmentFile(variableName, variableValue) {
    {
      let environmentFileLines = [];
      try {
        environmentFileLines = fs2.readFileSync(resolvedPath, "utf8").split(/\r?\n/);
      }
      catch { }
      const variablePattern = new RegExp("^\\s*".concat(variableName, "\\s*="));
      environmentFileLines = environmentFileLines.filter(line => !variablePattern.test(line));
      while (environmentFileLines.length && (environmentFileLines[(environmentFileLines.length - 1)] === ""))
        environmentFileLines.pop();
      if ((variableValue !== (null))) {
        {
          const escapedValue = String(variableValue).replace(/\r?\n/g, "\\n"), 
            quoteCharacter = !escapedValue.includes("\"") ? "\"" : !escapedValue.includes("'") ? "'" : "`";
          environmentFileLines.push("".concat(variableName, "=").concat(quoteCharacter)["concat"](escapedValue).concat(quoteCharacter));
        }
      }
      fs2.writeFileSync(resolvedPath, "".concat(environmentFileLines.join("\n"), "\n"));
    }
  }
  function scheduleExit(delayMs = 2500) {
    setTimeout(() => process.exit(0), delayMs);
  }
  async function platformSet(variableName, variableValue) {
    const platform = detectPlatform();
    if (platform === "render")
      await parseJson("PUT", getRenderEnvironmentVariableUrl(variableName), getRenderHeaders(), { value: variableValue }), await deployRenderService();
    else {
      if ((platform === "railway"))
        await runRailwayGraphQL("mutation($input: VariableUpsertInput!){variableUpsert(input:$input)}", {
          ...getRailwayIdentifiers(),
          name: variableName,
          value: variableValue
        });
      else {
        if (platform === "heroku")
          await (parseJson("PATCH", (getHerokuConfigVariablesUrl()), getHerokuHeaders(), ({ [variableName]: variableValue })));
        else {
          if ((platform === "koyeb"))
            await (updateKoyebService((filteredEnvironmentVariables => {
              const filteredItems = filteredEnvironmentVariables.filter(environmentVariable => environmentVariable.key !== variableName), 
                environmentValue = filteredEnvironmentVariables.find(environmentVariable => environmentVariable.scopes && environmentVariable.scopes.length) || {}.scopes || (process.env.KOYEB_REGION ? ["region:".concat(process.env.KOYEB_REGION)] : undefined), 
                updatedServiceDefinition = { key: variableName, value: variableValue };
              if (environmentValue)
                updatedServiceDefinition.scopes = environmentValue;
              return filteredItems.push(updatedServiceDefinition), filteredItems;
            })));
          else
            return updateEnvironmentFile(variableName, variableValue), scheduleExit(), "local";
        }
      }
    }
    return platform;
  }
  async function platformDelete(variableName) {
    const platform = detectPlatform();
    if ((platform === "render"))
      await (parseJson("DELETE", getRenderEnvironmentVariableUrl(variableName), (getRenderHeaders()))), await deployRenderService();
    else {
      if ((platform === "railway")) {
        await runRailwayGraphQL("mutation($input: VariableDeleteInput!){variableDelete(input:$input)}", { ...getRailwayIdentifiers(), name: variableName });
      }
      else {
        if (platform === "heroku")
          await (parseJson("PATCH", (getHerokuConfigVariablesUrl()), (getHerokuHeaders()), ({ [variableName]: null })));
        else {
          if (platform === "koyeb")
            await updateKoyebService((items => items.filter(environmentVariable => environmentVariable.key !== variableName)));
          else
            return updateEnvironmentFile(variableName, (null)), scheduleExit(), "local";
        }
      }
    }
    return platform;
  }
  const PLATFORM_LABEL = {
    render: "Render",
    railway: "Railway",
    koyeb: "Koyeb",
    heroku: "Heroku",
    local: ".env file"
  };
  async function persistVariable(variableName, variableValue) {
    try {
      const sourceData = readVariables() || {};
      sourceData[variableName] = variableValue, writeVariables(sourceData);
    }
    catch (caughtError5) {
      console.error("[PERSIST LOCAL ERROR]", caughtError5.message);
    }
    process.env[variableName] = variableValue;
    try {
      const koyebServiceId = await platformSet(variableName, variableValue);
      return __fmt(LX.SAVED_ON_THE_BOT_WILL, ({ v1: PLATFORM_LABEL[koyebServiceId] }));
    }
    catch (caughtError6) {
      return console.error("[PERSIST PLATFORM ERROR]", caughtError6.message), __fmt(LX.PLATFORM_SYNC_FAILED, { v1: caughtError6.message });
    }
  }
  function canSync() {
    {
      const environment = process.env;
      switch (detectPlatform()) {
        case "render":
          return Boolean(environment.RENDER_API_KEY && environment.RENDER_SERVICE_ID);
        case "railway":
          return Boolean(environment.RAILWAY_API_TOKEN);
        case "heroku":
          return Boolean((environment.HEROKU_API_KEY && environment.HEROKU_APP_NAME));
        case "koyeb":
          return Boolean(environment.KOYEB_API_TOKEN);
        default:
          return true;
      }
    }
  }
  async function removeVariable(variableName) {
    {
      try {
        {
          const sourceData = readVariables() || {};
          delete sourceData[variableName], writeVariables(sourceData);
        }
      }
      catch (caughtError7) {
        console.error("[REMOVE LOCAL ERROR]", caughtError7.message);
      }
      delete process.env[variableName];
      try {
        {
          const platformResult = await platformDelete(variableName);
          return platformResult ? __fmt(LX.REMOVED_FROM_THE_BOT_WILL, { v1: PLATFORM_LABEL[platformResult] }) : "";
        }
      }
      catch (caughtError8) {
        return console.error("[REMOVE PLATFORM ERROR]", caughtError8.message), __fmt(LX.PLATFORM_SYNC_FAILED, ({ v1: caughtError8.message }));
      }
    }
  }
  return {
    persistVar: persistVariable,
    platformSet,
    platformDel: platformDelete,
    removeVar: removeVariable,
    canSync,
    detectPlatform,
    PLATFORM_LABEL
  };
})());
module.exports = { ...database, ...hostsync };
