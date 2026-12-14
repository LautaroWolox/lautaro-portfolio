export const categories = [
 ['all','Todas','All'],['backend','Backend','Backend'],['frontend','Frontend','Frontend'],['data','Datos','Data'],['platform','Cloud & DevOps','Cloud & DevOps'],['security','Seguridad','Security']
]
export const tech = [
 ['Java','JAVA','backend','9+','8 / 11 / 17 / 21'],
 ['Spring','SP','backend','8','Boot · MVC · Security'],
 ['JavaScript / TypeScript','TS','frontend','7','Web · APIs'],
 ['SQL Server / Oracle','SQL','data','8','SQL · JDBC'],
 ['Angular','NG','frontend','6','AngularJS · Angular'],
 ['React / React Native','RE','frontend','4','Web · Mobile'],
 ['Vue.js','VUE','frontend','3','Vue 3 · Pinia · PrimeVue'],
 ['Node.js','JS','backend','3','Node · REST'],
 ['.NET Core','.NET','backend','2','API'],
 ['MongoDB / MySQL','DB','data','5','NoSQL · SQL'],
 ['OpenShift / AWS / Azure','CLD','platform','5','OCP4 · Cloud'],
 ['GitLab CI / Jenkins','CI','platform','5','CI/CD · Pipelines'],
 ['Dynatrace / Grafana / Kibana','OBS','platform','3','Observability'],
 ['OAuth2 / JWT / LDAP / CyberArk','SEC','security','5','Identity · Federation'],
 ['RabbitMQ / Kafka','MQ','backend','4','Messaging · Events'],
 ['SonarQube','SQ','platform','5','Code quality']
]
export const cases=[
 {sector:'TELECOM / ARCHITECTURE',title:['De legacy a microservicios','From legacy to microservices'],desc:['Migración progresiva de cinco módulos de Field Manager a Java 21 y Spring Boot 3, integrados con la plataforma existente.','Progressive migration of five Field Manager modules to Java 21 and Spring Boot 3, integrated with the existing platform.'],impact:['5 módulos migrados','5 modules migrated'],from:'LEGACY',nodes:['M1','M2','M3','M4','M5'],tags:['Java 21','Spring Boot','OCP4']},
 {sector:'TELECOM / SECURITY',title:['Identidad federada','Federated identity'],desc:['Creación de un microservicio para integrar autenticación federada mediante CyberArk, OAuth2, JWT y fallback LDAP.','Creation of an identity service integrating CyberArk federation, OAuth2, JWT and LDAP fallback.'],impact:['Identidad desacoplada','Decoupled identity'],from:'IDENTITY',nodes:['OAuth2','JWT','LDAP'],tags:['Spring Security','CyberArk','REST']},
 {sector:'BANKING / BIOMETRICS',title:['Biometría en banca digital','Digital banking biometrics'],desc:['Soluciones biométricas para desbloqueo de cuentas, validación RENAPER e interfaces web y mobile.','Biometric account-unlock solutions, RENAPER verification and web and mobile interfaces.'],impact:['Integración web + mobile','Web + mobile integration'],from:'IDENTITY',nodes:['WEB','API','MOBILE'],tags:['React','React Native','Java']}
]