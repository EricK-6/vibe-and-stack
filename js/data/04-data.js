SB.cat({ id: "sql-db", layer: "data", name: "Relational (SQL) Database", pick: "many",
  what: "Stores data in tables with rows and columns, linked by relationships, and queried with SQL. The safest default for most apps.",
  analogy: "A very organized set of spreadsheets that reference each other." }, [
  ["postgresql", "PostgreSQL", "d:postgresql", "Powerful, open-source relational database. Reliable, feature-rich and the go-to choice for most new apps.", 2, 1, "", "sql"],
  ["mysql", "MySQL", "d:mysql", "The world's most popular open-source database, used by WordPress and countless apps.", 1, 1, "", "sql"],
  ["mariadb", "MariaDB", "d:mariadb", "Community-driven fork of MySQL that works as a drop-in replacement.", 1, 0, "", "sql"],
  ["sqlite", "SQLite", "d:sqlite", "A whole database in a single file with no server needed. Perfect for learning, mobile apps and small sites.", 1, 1, "", "sql"],
  ["mssql", "Microsoft SQL Server", "d:microsoftsqlserver", "Microsoft's enterprise database, common with .NET applications.", 2, 0, "", "sql"],
  ["oracle", "Oracle Database", "d:oracle", "Enterprise database used by banks and large corporations.", 3, 0, "", "sql"],
  ["db2", "IBM Db2", "s:ibm|g:🏦", "IBM's enterprise database, common on mainframes.", 3, 0, "", "sql"],
  ["cockroach", "CockroachDB", "d:cockroachdb|s:cockroachlabs", "Distributed SQL database that survives server and even whole-region failures.", 3, 0, "", "sql"],
  ["rds", "Amazon RDS", "s:amazonrds|d:amazonwebservices", "Managed PostgreSQL, MySQL and more on AWS. Backups and updates are handled for you.", 2, 1, "aws", "sql"],
  ["aurora", "Amazon Aurora", "s:amazonrds|d:amazonwebservices", "AWS's cloud-native, MySQL- and PostgreSQL-compatible database with high performance.", 2, 0, "aws", "sql"],
  ["cloudsql", "Google Cloud SQL", "d:googlecloud", "Managed MySQL, PostgreSQL and SQL Server on Google Cloud.", 2, 0, "gcp", "sql"],
  ["spanner", "Cloud Spanner", "s:googlecloudspanner|d:googlecloud", "Google's globally distributed, strongly consistent SQL database.", 3, 0, "gcp", "sql"],
  ["azuresql", "Azure SQL Database", "d:azuresqldatabase|d:azure", "Managed SQL Server database in Microsoft Azure.", 2, 0, "azure", "sql"],
  ["planetscale", "PlanetScale", "s:planetscale", "Serverless database platform (MySQL/Vitess and Postgres) with Git-like database branching.", 2, 0, "", "sql"],
  ["neon", "Neon", "s:neon|g:🟢", "Serverless PostgreSQL that scales to zero and supports branching like Git.", 1, 0, "", "sql"],
  ["turso", "Turso (libSQL)", "s:turso|g:🐢", "SQLite hosted at the edge for low-latency global apps.", 2, 0, "", "sql"],
  ["tidb", "TiDB", "s:tidb|s:pingcap", "MySQL-compatible distributed database for very large scale.", 3, 0, "", "sql"],
  ["yugabyte", "YugabyteDB", "d:yugabytedb|s:yugabytedb", "Distributed, PostgreSQL-compatible database.", 3, 0, "", "sql"]
]);

SB.cat({ id: "nosql", layer: "data", name: "NoSQL Database", pick: "many",
  what: "Databases that don't use fixed tables: documents (JSON), key-value pairs or wide columns. Flexible and easy to scale for some workloads.",
  analogy: "A filing cabinet of folders where every folder can hold different papers." }, [
  ["mongodb", "MongoDB", "d:mongodb", "Stores flexible JSON-like documents instead of tables. Easy to start with and to scale.", 1, 1],
  ["dynamodb", "Amazon DynamoDB", "d:dynamodb|s:amazondynamodb", "Fully managed key-value and document database on AWS, fast at any scale.", 2, 0, "aws"],
  ["firestore", "Cloud Firestore", "d:firebase", "Firebase's real-time NoSQL document database that syncs to web and mobile apps.", 1, 1, "firebase,gcp"],
  ["rtdb", "Firebase Realtime Database", "d:firebase", "A JSON tree that syncs to every connected client in real time.", 1, 0, "firebase"],
  ["cosmosdb", "Azure Cosmos DB", "d:cosmosdb|d:azure", "Microsoft's globally distributed, multi-model database.", 3, 0, "azure"],
  ["cassandra", "Apache Cassandra", "d:cassandra", "Wide-column database for massive, write-heavy workloads across many servers (Netflix, Apple).", 3, 0],
  ["scylla", "ScyllaDB", "s:scylladb|g:🐙", "Cassandra-compatible database rewritten in C++ for much higher performance.", 3, 0],
  ["couchbase", "Couchbase", "d:couchbase", "Document database with built-in caching, SQL-like queries and mobile sync.", 2, 0],
  ["couchdb", "Apache CouchDB", "d:couchdb", "Document database that syncs between devices. Great for offline-first apps.", 2, 0],
  ["bigtable", "Cloud Bigtable", "s:googlebigtable|d:googlecloud", "Google's wide-column database for huge analytical and operational workloads.", 3, 0, "gcp"],
  ["hbase", "Apache HBase", "d:hbase|s:apachehbase", "Wide-column store built on Hadoop for very large tables.", 3, 0],
  ["ravendb", "RavenDB", "d:ravendb|g:🐦‍⬛", "Fully transactional NoSQL document database, friendly for .NET developers.", 2, 0],
  ["surrealdb", "SurrealDB", "d:surrealdb|s:surrealdb", "Multi-model database (document, graph, relational) with its own SQL-like language.", 2, 0],
  ["rethinkdb", "RethinkDB", "d:rethinkdb", "Pushes live query results to your app in real time. Community maintained.", 2, 0]
]);

SB.cat({ id: "specialdb", layer: "data", name: "Graph & Time-Series Database", pick: "many",
  what: "Specialist databases. Graph databases store relationships (friends of friends). Time-series databases store measurements over time (sensor data, metrics).",
  analogy: "A family tree and a heart-rate monitor: each shaped for one kind of data." }, [
  ["neo4j", "Neo4j", "d:neo4j", "The most popular graph database. Store data as nodes and relationships, ideal for social networks and recommendations.", 2, 1],
  ["neptune", "Amazon Neptune", "s:amazonneptune|d:amazonwebservices", "Managed graph database on AWS.", 3, 0, "aws"],
  ["arangodb", "ArangoDB", "d:arangodb", "Multi-model database that combines graph, document and key-value.", 3, 0],
  ["memgraph", "Memgraph", "s:memgraph|g:🕸️", "In-memory graph database for real-time graph analytics.", 3, 0],
  ["dgraph", "Dgraph", "s:dgraph|g:🕸️", "Distributed graph database with a GraphQL-native API.", 3, 0],
  ["janusgraph", "JanusGraph", "s:janusgraph|g:🕸️", "Open-source graph database for very large graphs.", 3, 0],
  ["influxdb", "InfluxDB", "d:influxdb", "Database built for time-stamped data like metrics, sensor readings and events.", 2, 1],
  ["timescale", "TimescaleDB", "s:timescale|d:postgresql", "PostgreSQL extension that turns Postgres into a powerful time-series database.", 2, 0, "postgresql"],
  ["questdb", "QuestDB", "d:questdb|s:questdb", "High-performance time-series database you query with SQL.", 3, 0],
  ["victoriametrics", "VictoriaMetrics", "s:victoriametrics|g:📈", "Fast, cost-efficient time-series database for monitoring data.", 3, 0]
]);

SB.cat({ id: "cache", layer: "data", name: "Cache & In-Memory Store", pick: "many",
  what: "A cache keeps frequently used data in memory so your app doesn't hit the slow database every time.",
  analogy: "Keeping your most-used tools on the desk instead of in the basement." }, [
  ["redis", "Redis", "d:redis", "In-memory data store for caching, sessions, queues and leaderboards. Extremely fast.", 1, 1],
  ["valkey", "Valkey", "s:valkey|d:redis", "Open-source fork of Redis backed by the Linux Foundation.", 2, 0],
  ["memcached", "Memcached", "d:memcached|s:memcached", "Simple, high-performance in-memory cache for speeding up dynamic sites.", 2, 0],
  ["dragonfly", "Dragonfly", "s:dragonfly|g:🐉", "Redis-compatible in-memory store designed for modern multi-core servers.", 2, 0],
  ["elasticache", "Amazon ElastiCache", "s:amazonelasticache|d:amazonwebservices", "Managed Redis, Valkey or Memcached on AWS.", 2, 0, "aws"],
  ["upstash", "Upstash", "s:upstash", "Serverless Redis and queues, billed per request. Works well with edge functions.", 1, 0],
  ["hazelcast", "Hazelcast", "s:hazelcast|g:⚡", "Distributed in-memory computing platform, popular with Java.", 3, 0],
  ["ignite", "Apache Ignite", "d:apacheignite|g:🔥", "Distributed in-memory database and compute platform.", 3, 0]
]);

SB.cat({ id: "search", layer: "data", name: "Search Engine", pick: "many",
  what: "Databases are bad at 'search like Google'. Search engines give fast, typo-tolerant, ranked results.",
  analogy: "The index at the back of a book, kept always up to date." }, [
  ["elasticsearch", "Elasticsearch", "d:elasticsearch", "Powerful full-text search and analytics engine. Also widely used for logs.", 3, 1],
  ["opensearch", "OpenSearch", "d:opensearch|s:opensearch", "Open-source fork of Elasticsearch led by AWS.", 3, 0],
  ["solr", "Apache Solr", "d:solr|s:apachesolr", "Mature, open-source enterprise search platform built on Lucene.", 3, 0],
  ["algolia", "Algolia", "d:algolia|s:algolia", "Hosted search-as-you-type with typo tolerance and ready-made UI libraries.", 1, 1],
  ["meilisearch", "Meilisearch", "s:meilisearch", "Open-source, very easy, typo-tolerant instant search engine.", 1, 0],
  ["typesense", "Typesense", "s:typesense|g:🔎", "Open-source, fast search engine and Algolia alternative.", 1, 0]
]);

SB.cat({ id: "orm", layer: "data", name: "ORM & Database Access", pick: "one",
  what: "An ORM lets you work with database rows as objects in your language, so you write less raw SQL. It must match your backend language and database.",
  analogy: "A translator between your code's language and the database's language." }, [
  ["prisma", "Prisma", "d:prisma", "Type-safe database toolkit for Node.js and TypeScript with a readable schema and auto-completion.", 1, 1, "be:js;sql,mongodb"],
  ["drizzle", "Drizzle ORM", "s:drizzle|d:drizzle", "Lightweight TypeScript ORM that feels like writing SQL.", 2, 0, "be:js;sql"],
  ["typeorm", "TypeORM", "d:typeorm", "Decorator-based ORM for TypeScript, similar to Hibernate.", 2, 0, "be:js;sql,mongodb"],
  ["sequelize", "Sequelize", "d:sequelize", "Mature promise-based ORM for Node.js.", 2, 0, "be:js;sql"],
  ["knex", "Knex.js", "s:knexdotjs|g:🧮", "Flexible SQL query builder for Node.js.", 2, 0, "be:js;sql"],
  ["mongoose", "Mongoose", "d:mongoose|s:mongoose", "Define schemas and models for MongoDB in Node.js.", 1, 1, "be:js;mongodb"],
  ["sqlalchemy", "SQLAlchemy", "d:sqlalchemy", "Python's most powerful SQL toolkit and ORM.", 2, 1, "be-py;sql"],
  ["sqlmodel", "SQLModel", "d:sqlmodel|d:python", "Simple Python ORM by the creator of FastAPI, built on SQLAlchemy.", 1, 0, "be-py;sql"],
  ["django-orm", "Django ORM", "d:django", "Django's built-in ORM: define models as Python classes and query without SQL.", 1, 0, "django;sql"],
  ["hibernate", "Hibernate / JPA", "d:hibernate|s:hibernate", "The standard Java ORM that maps Java objects to database tables.", 3, 0, "jvm;sql"],
  ["spring-data", "Spring Data JPA", "d:spring", "Repositories that generate database queries for Spring apps.", 2, 0, "spring;sql"],
  ["mybatis", "MyBatis", "g:🐦", "Java persistence framework where you write SQL and it maps the results.", 2, 0, "jvm;sql"],
  ["jooq", "jOOQ", "g:🧮", "Write type-safe SQL directly in Java.", 3, 0, "jvm;sql"],
  ["exposed", "Exposed", "d:kotlin", "Kotlin SQL library from JetBrains.", 2, 0, "be-kotlin;sql"],
  ["efcore", "Entity Framework Core", "d:dotnetcore|d:dot-net", "Microsoft's ORM for .NET with LINQ queries and migrations.", 2, 1, "dotnet;sql"],
  ["dapper", "Dapper", "d:dot-net", "Fast micro-ORM for .NET, created at Stack Overflow.", 2, 0, "dotnet;sql"],
  ["gorm", "GORM", "d:go", "The most popular ORM for Go.", 2, 0, "be-go;sql"],
  ["sqlc", "sqlc", "d:go", "Write SQL and get type-safe Go code generated for you.", 2, 0, "be-go;sql"],
  ["diesel", "Diesel", "d:rust", "Safe, extensible ORM and query builder for Rust.", 3, 0, "be-rust;sql"],
  ["seaorm", "SeaORM", "d:rust", "Async ORM for Rust.", 2, 0, "be-rust;sql"],
  ["sqlx", "SQLx", "d:rust", "Async SQL toolkit for Rust with compile-time checked queries.", 2, 0, "be-rust;sql"],
  ["eloquent", "Eloquent", "d:laravel", "Laravel's elegant ActiveRecord ORM.", 1, 0, "laravel;sql"],
  ["doctrine", "Doctrine", "d:doctrine|s:doctrine", "The standard ORM for Symfony and many PHP projects.", 2, 0, "be-php;sql"],
  ["activerecord", "Active Record", "d:rails", "Rails' built-in ORM: database tables become Ruby classes.", 1, 0, "rails;sql"],
  ["ecto", "Ecto", "d:elixir", "Database wrapper and query language for Elixir.", 2, 0, "be-elixir;sql"]
]);

SB.cat({ id: "storage", layer: "data", name: "Files, Media & CDN", pick: "many",
  what: "Object storage holds files like images, videos and backups. A CDN copies them to servers around the world so they load fast everywhere.",
  analogy: "A warehouse for boxes, plus local delivery depots in every city." }, [
  ["s3", "Amazon S3", "s:amazons3|d:amazonwebservices", "Store any amount of files in the cloud. The industry standard for object storage.", 1, 1, "aws"],
  ["gcs", "Google Cloud Storage", "s:googlecloudstorage|d:googlecloud", "Object storage on Google Cloud.", 1, 0, "gcp"],
  ["azureblob", "Azure Blob Storage", "d:azure", "Object storage on Microsoft Azure.", 1, 0, "azure"],
  ["r2", "Cloudflare R2", "d:cloudflare", "S3-compatible object storage with no egress (download) fees.", 1, 0],
  ["minio", "MinIO", "s:minio", "Self-hosted, S3-compatible object storage.", 2, 0],
  ["b2", "Backblaze B2", "s:backblaze", "Low-cost, S3-compatible cloud storage.", 1, 0],
  ["cloudinary", "Cloudinary", "s:cloudinary", "Upload, resize, optimize and deliver images and videos with simple URLs.", 1, 1],
  ["uploadthing", "UploadThing", "s:uploadthing|g:📤", "File uploads for TypeScript apps in a few lines of code.", 1, 0, "fe:js"],
  ["mux", "Mux", "s:mux", "Video API: upload, encode and stream video easily.", 2, 0],
  ["cloudflare-cdn", "Cloudflare CDN", "d:cloudflare", "Global CDN, DNS, DDoS protection and caching in front of your site, with a generous free tier.", 1, 1],
  ["cloudfront", "Amazon CloudFront", "s:amazoncloudfront|d:amazonwebservices", "AWS's content delivery network: serves files from locations near your users.", 2, 0, "aws"],
  ["fastly", "Fastly", "s:fastly", "Edge cloud platform and CDN with programmable caching.", 3, 0],
  ["akamai", "Akamai", "s:akamai", "One of the oldest and largest CDNs, used by enterprises.", 3, 0],
  ["bunny", "Bunny.net", "s:bunnydotnet|g:🐰", "Affordable, fast CDN, storage and video streaming.", 1, 0]
]);

SB.cat({ id: "warehouse", layer: "data", name: "Data Warehouse & BI", pick: "many",
  what: "Analytics databases are built to answer big questions over millions of rows, such as sales per country this year. BI tools turn the answers into dashboards.",
  analogy: "The company's archive room plus the analyst who draws the charts." }, [
  ["snowflake", "Snowflake", "s:snowflake|d:snowflake", "Cloud data warehouse for analyzing large amounts of business data with SQL.", 2, 1],
  ["bigquery", "Google BigQuery", "s:googlebigquery|d:googlecloud", "Serverless data warehouse that runs SQL over terabytes in seconds.", 2, 1, "gcp"],
  ["redshift", "Amazon Redshift", "s:amazonredshift|d:amazonwebservices", "AWS's data warehouse for large-scale analytics.", 2, 0, "aws"],
  ["synapse", "Azure Synapse Analytics", "d:azure", "Microsoft's analytics service that combines data warehousing and big data.", 3, 0, "azure"],
  ["databricks", "Databricks", "s:databricks|d:databricks", "Lakehouse platform for data engineering, analytics and ML, built on Apache Spark.", 3, 0],
  ["clickhouse", "ClickHouse", "d:clickhouse|s:clickhouse", "Extremely fast open-source column database for real-time analytics.", 2, 0],
  ["duckdb", "DuckDB", "d:duckdb|s:duckdb", "In-process analytics database, like SQLite for fast analysis of CSV and Parquet files.", 1, 0],
  ["druid", "Apache Druid", "s:apachedruid|g:📊", "Real-time analytics database for sub-second queries on event data.", 3, 0],
  ["trino", "Trino / Presto", "d:trino|s:trino", "Query data across many sources with one SQL engine.", 3, 0],
  ["metabase", "Metabase", "s:metabase", "Easy open-source BI tool: ask questions and build dashboards without code.", 1, 0],
  ["superset", "Apache Superset", "s:apachesuperset|g:📊", "Open-source data exploration and dashboard platform.", 2, 0],
  ["tableau", "Tableau", "d:tableau|s:tableau", "Popular visual analytics and dashboard tool.", 1, 0],
  ["powerbi", "Power BI", "d:powerbi|s:powerbi", "Microsoft's business intelligence and reporting tool.", 1, 0],
  ["looker", "Looker", "s:looker", "Google Cloud's BI platform with a semantic modeling layer.", 2, 0]
]);

SB.cat({ id: "pipelines", layer: "data", name: "Data Pipelines & Big Data", pick: "many",
  what: "Tools that move, clean and transform data between systems on a schedule or in real time (ETL/ELT), and process data too big for one computer.",
  analogy: "Conveyor belts and sorting machines in a factory." }, [
  ["spark", "Apache Spark", "d:apachespark|s:apachespark", "Processes big data across many machines, for ETL, analytics and machine learning.", 3, 1],
  ["hadoop", "Apache Hadoop", "d:hadoop|s:apachehadoop", "The original big-data framework (HDFS storage plus processing). Mostly legacy now.", 3, 0],
  ["flink", "Apache Flink", "d:flink|s:apacheflink", "Real-time stream processing at scale.", 3, 0],
  ["beam", "Apache Beam", "s:apachebeam|g:🌊", "Unified model for batch and streaming pipelines that run on Spark, Flink or Dataflow.", 3, 0],
  ["airflow", "Apache Airflow", "d:apacheairflow|s:apacheairflow", "Schedule and monitor data pipelines written as Python code (DAGs).", 2, 1],
  ["dagster", "Dagster", "s:dagster|g:🐙", "Data orchestrator focused on data assets, testing and observability.", 2, 0],
  ["prefect", "Prefect", "s:prefect", "Python-native workflow orchestration with a friendly UI.", 2, 0],
  ["dbt", "dbt", "s:dbt|d:dbt", "Transform data inside your warehouse using SQL, with version control and tests.", 2, 1],
  ["fivetran", "Fivetran", "s:fivetran", "Managed connectors that copy data from apps like Salesforce and Stripe into your warehouse.", 1, 0],
  ["airbyte", "Airbyte", "s:airbyte", "Open-source data integration with hundreds of connectors.", 2, 0],
  ["iceberg", "Apache Iceberg", "s:apacheiceberg|g:🧊", "Open table format for huge analytic datasets in data lakes.", 3, 0]
]);

SB.cat({ id: "messaging", layer: "data", name: "Messaging, Queues & Background Jobs", pick: "many",
  what: "Queues let one part of your system hand work to another without waiting, like sending emails or resizing images. Event streams record everything that happened.",
  analogy: "A ticket rail in a kitchen: orders wait in line until a cook is free." }, [
  ["kafka", "Apache Kafka", "d:apachekafka|s:apachekafka", "Distributed event streaming platform: durable, ordered event logs with massive throughput.", 3, 1],
  ["rabbitmq", "RabbitMQ", "d:rabbitmq", "Reliable, flexible message broker for background jobs and communication between services.", 2, 1],
  ["nats", "NATS", "d:nats|s:natsdotio", "Lightweight, very fast messaging system for cloud-native apps.", 2, 0],
  ["pulsar", "Apache Pulsar", "s:apachepulsar|g:✴️", "Cloud-native messaging and streaming with multi-tenancy and geo-replication.", 3, 0],
  ["activemq", "Apache ActiveMQ", "d:activemq|s:apacheactivemq", "Classic Java-based message broker (JMS).", 2, 0],
  ["sqs", "Amazon SQS", "s:amazonsqs|d:amazonwebservices", "Fully managed message queue on AWS that decouples services and buffers work.", 1, 1, "aws"],
  ["sns", "Amazon SNS", "s:amazonsimplenotificationservice|d:amazonwebservices", "Pub/sub messaging that fans out events to many subscribers (queues, email, SMS).", 2, 0, "aws"],
  ["kinesis", "Amazon Kinesis", "s:amazonkinesis|d:amazonwebservices", "Real-time data streaming on AWS.", 3, 0, "aws"],
  ["eventbridge", "Amazon EventBridge", "s:amazoneventbridge|d:amazonwebservices", "Serverless event bus that routes events between AWS services and apps.", 2, 0, "aws"],
  ["pubsub", "Google Cloud Pub/Sub", "s:googlepubsub|d:googlecloud", "Global messaging and event ingestion on Google Cloud.", 2, 0, "gcp"],
  ["servicebus", "Azure Service Bus", "d:azure", "Enterprise message broker on Microsoft Azure.", 2, 0, "azure"],
  ["zeromq", "ZeroMQ", "s:zeromq", "Embedded high-speed messaging library that needs no broker.", 3, 0],
  ["celery", "Celery", "d:celery|s:celery", "Run background tasks in Python (send emails, process files) using Redis or RabbitMQ.", 2, 0, "be-py;redis,rabbitmq"],
  ["bullmq", "BullMQ", "g:🐂", "Robust job queues for Node.js, backed by Redis.", 2, 0, "be:js;redis"],
  ["sidekiq", "Sidekiq", "s:sidekiq|g:⚙️", "Background job processing for Ruby, backed by Redis.", 2, 0, "be-ruby;redis"],
  ["temporal", "Temporal", "s:temporal", "Durable workflow engine: long-running processes that survive crashes and retries.", 3, 0]
]);
