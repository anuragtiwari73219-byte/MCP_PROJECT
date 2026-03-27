import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import{z} from "zod";

// create a MCP server

const server= new McpServer({
    name:"Currency Converter MCP server",
    version:"1.0.0"
});


server.tool(
    "ConverCurrency",
    "Convert amount from one currency to another",
    {
         amount:z.number().describe("Amount to convert for e.g.100"),
         from: z.string().describe("base currency code, e.g USD"),
         to: z.string().describe("Target currency code,e.g. INR")
    },
    async({amount,from,to})=>{
        try{


            const res=await fetch("https://open.er-api.com/v6/latest/${from.toUpperCase()}");
            const data=await res.json();
            const rate=data.rates[to.toUpperCase()];
            const Converted=(amount*rate).toFixed(2);
            const result='${amount} ${from.toUpperCase()}=${Converted} ${to.toUpperCase}';

            // need to implement actual code
            return{

                content: [
                    {
                       type:"text",
                       text:"Converted currency is 100 INR"
                    },
                       

                ],
            };
        }catch(err){
            return{
                content:[
                    {
                        type:"text",
                        text : result
                    },
                ],
            };

        }
    }
);

// start the server with stdio transport

async function startServer(params){
    const transport=new StdioServerTransport();
    await server.connect(transport);
    console.error("MCP convert currency server started");

 }

 startServer().catch((error) => {
    console.error("failed to start MCP server ",error);
    process.exit(1);
 });

