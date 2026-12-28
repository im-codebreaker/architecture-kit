workspace "Online shop" "C4 example: a small fictional online shop." {

    model {
        customer = person "Customer" "Buys products."
        employee = person "Employee" "Adds products and prepares orders."

        shop = softwareSystem "Online shop" "Sells products online." {
            website = container "Website" "Shows the shop to customers, and the admin area to employees." "Nuxt"
            api = container "API" "Applies the business rules and exposes them over HTTP." "Fastify"
            database = container "Database" "Stores products, customers and orders." "PostgreSQL" "Database"
            cache = container "Cache" "Keeps frequent answers to reduce the load on the database." "Redis" "Database"
        }

        stripe = softwareSystem "Stripe" "Charges customers." "External"
        brevo = softwareSystem "Brevo" "Sends emails." "External"
        analytics = softwareSystem "Google Analytics" "Measures website traffic." "External"
        reseller = softwareSystem "Reseller website" "Sells our products through our API." "External"

        # People and systems that use the shop
        customer -> website "Places orders" "HTTPS"
        employee -> website "Adds products and prepares orders" "HTTPS"
        reseller -> api "Searches products and places orders" "JSON over HTTPS"

        # Inside the shop
        website -> api "Reads and manages products and orders" "JSON over HTTPS"
        api -> database "Reads and writes data" "PostgreSQL protocol"
        api -> cache "Reads and writes cached answers" "Redis protocol (RESP)"

        # External systems the shop relies on
        website -> analytics "Sends page views" "HTTPS"
        api -> stripe "Requests payments" "JSON over HTTPS"
        stripe -> api "Sends the payment status" "Webhook over HTTPS"
        api -> brevo "Requests emails" "JSON over HTTPS"
    }

    views {
        systemContext shop "SystemContext" "Who uses the shop, and which systems it exchanges data with." {
            include *
            autoLayout tb 300 200
        }

        container shop "Containers" "What runs separately inside the shop." {
            include *
            autoLayout lr 300 150
        }

        styles {
            element "Element" {
                color #ffffff
            }
            element "Person" {
                shape person
                background #08427b
            }
            element "Software System" {
                background #1168bd
            }
            element "Container" {
                background #2f7ab8
            }
            element "Database" {
                shape cylinder
            }
            element "External" {
                background #6b6b6b
            }
        }
    }

    configuration {
        scope softwaresystem
    }
}
