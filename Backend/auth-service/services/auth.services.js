const bcrypt = require("bcrypt");
const { DataTypes } = require("sequelize");

const Tenant = require("../models/tenant.model");
const {
  createTenantDatabase,
  createTenantTables,
  getTenantConnection,
  getTenantDatabase,
  generateToken,
} = require("../utils/helper");

const registerTenant = async (payload) => {
  const existingTenant = await Tenant.findOne({
    where: {
      tenant_code: payload.tenantCode,
    },
  });

  if (existingTenant) {
    throw new Error("Tenant code already exists");
  }

  const databaseName = `tenant_${payload.tenantCode}`;

  await createTenantDatabase(databaseName);
  await createTenantTables(databaseName);

  const tenant = await Tenant.create({
    company_name: payload.companyName,
    tenant_code: payload.tenantCode,
    database_name: databaseName,
  });

  return tenant;
};

const adminSignup = async (payload) => {
  const databaseName = await getTenantDatabase(payload.tenantCode);

  const sequelize = getTenantConnection(databaseName);

  const User = sequelize.define(
    "users",
    {
      name: DataTypes.STRING,
      email: DataTypes.STRING,
      password: DataTypes.STRING,
      role: DataTypes.STRING,
    },
    {
      timestamps: true,
    },
  );

  const hashedPassword = await bcrypt.hash(payload.password, 10);

  const user = await User.create({
    name: payload.name,
    email: payload.email,
    password: hashedPassword,
    role: "ADMIN",
  });

  await sequelize.close();

  return user;
};

const adminLogin = async (payload) => {
  const tenant = await Tenant.findOne({
    where: {
      tenant_code: payload.tenantCode,
    },
  });

  if (!tenant) {
    throw new Error("Tenant not found");
  }

  const sequelize = getTenantConnection(tenant.database_name);

  const User = sequelize.define(
    "users",
    {
      name: DataTypes.STRING,
      email: DataTypes.STRING,
      password: DataTypes.STRING,
      role: DataTypes.STRING,
    },
    {
      timestamps: true,
    },
  );

  const user = await User.findOne({
    where: {
      email: payload.email,
    },
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isValidPassword = await bcrypt.compare(payload.password, user.password);

  if (!isValidPassword) {
    throw new Error("Invalid email or password");
  }

  const token = generateToken({
    userId: user.id,
    tenantCode: tenant.tenant_code,
    email: user.email,
    role: user.role,
  });

  await sequelize.close();

  return {
    token,
    user,
  };
};

const candidateSignup = async (payload) => {
  const databaseName = await getTenantDatabase(payload.tenantCode);
  const sequelize = getTenantConnection(databaseName);

  try {
    const User = sequelize.define(
      "users",
      {
        name: DataTypes.STRING,
        email: DataTypes.STRING,
        password: DataTypes.STRING,
        role: DataTypes.STRING,
      },
      {
        timestamps: true,
      },
    );

    const existingUser = await User.findOne({
      where: {
        email: payload.email,
      },
    });

    if (existingUser) {
      const error = new Error("Email already registered");
      error.status = 409;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(payload.password, 10);

    const candidate = await User.create({
      name: payload.name,
      email: payload.email,
      password: hashedPassword,
      role: "CANDIDATE",
    });

    return {
      id: candidate.id,
      name: candidate.name,
      email: candidate.email,
      role: candidate.role,
    };
  } finally {
    await sequelize.close();
  }
};

module.exports = {
  registerTenant,
  adminSignup,
  adminLogin,
  candidateSignup,
};
